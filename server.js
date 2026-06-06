/**
 * TCM Health App Server
 * 静态文件服务 + PayPal 支付收款 API
 */

// ============================================================
//  === 配置（首次使用前请检查 config/payments.js）===
// ============================================================

const express = require('express');
const http = require('http');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const bodyParser = require('body-parser');

const paypalConfig = require('./config/payments');
const PayPalAPI = require('./lib/paypal-api');
const PaymentStore = require('./lib/payment-store');

// ============================================================
//  初始化
// ============================================================

const ROOT = __dirname;
const PORT = process.env.PORT || 8080;

const paypal = new PayPalAPI(paypalConfig);
const store = new PaymentStore(paypalConfig.dataFile);

const app = express();
const server = http.createServer(app);

// ============================================================
//  中间件
// ============================================================

// JSON 请求体解析
app.use(bodyParser.json({ limit: '1mb' }));
app.use(bodyParser.urlencoded({ extended: true }));

// CORS — 允许跨域调用 API
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// ============================================================
//  API 路由 — 支付
// ============================================================

/**
 * POST /api/payments/create-order
 * 创建 PayPal 支付订单，返回 orderId 和 approval URL
 * Body: { username (必填) }
 */
app.post('/api/payments/create-order', async (req, res) => {
  try {
    const { username } = req.body;
    if (!username) {
      return res.status(400).json({ error: '缺少 username' });
    }

    const amount = req.body.amount || paypalConfig.membershipPrice;
    const currency = req.body.currency || paypalConfig.membershipCurrency;
    const description = req.body.description || paypalConfig.membershipDescription;

    // 调用 PayPal API 创建订单
    const order = await paypal.createOrder({
      amount,
      currency,
      description: `${description} (${username})`,
      returnUrl: paypalConfig.returnUrl || undefined,
      cancelUrl: paypalConfig.cancelUrl || undefined,
    });

    // 从 PayPal 返回的 links 中提取 approval URL
    const approvalLink = order.links?.find(l => l.rel === 'payer-action')?.href || '';

    // 本地记录
    store.add({
      id: crypto.randomUUID(),
      orderId: order.id,
      username,
      amount: Number(amount),
      currency,
      status: order.status, // 'CREATED'
      description,
    });

    console.log(`[支付] 订单创建: ${order.id} | 用户: ${username} | 金额: ${amount} ${currency}`);

    res.json({
      success: true,
      orderId: order.id,
      status: order.status,
      approvalUrl: approvalLink,
      amount: Number(amount),
      currency,
      description,
    });
  } catch (err) {
    console.error('[支付] 创建订单失败:', err.message);
    res.status(500).json({ error: '创建订单失败', detail: err.message });
  }
});

/**
 * POST /api/payments/capture/:orderId
 * 捕获/完成支付（用户已在 PayPal 页面批准后调用）
 * Body: { username (必填) }
 */
app.post('/api/payments/capture/:orderId', async (req, res) => {
  try {
    const { orderId } = req.params;
    const { username } = req.body;

    if (!username) {
      return res.status(400).json({ error: '缺少 username' });
    }

    // 捕获支付
    const capture = await paypal.captureOrder(orderId);

    // 检查捕获状态
    const isCompleted = capture.status === 'COMPLETED';
    const captureDetails = capture.purchase_units?.[0]?.payments?.captures?.[0];

    // 更新本地记录
    store.updateByOrderId(orderId, {
      status: capture.status,
      captureTime: new Date().toISOString(),
      payerEmail: capture.payer?.email_address || '',
      payerName: capture.payer?.name?.given_name
        ? `${capture.payer.name.given_name} ${capture.payer.name.surname || ''}`
        : '',
    });

    if (isCompleted) {
      console.log(`[支付] ✓ 支付成功: ${orderId} | 用户: ${username} | 金额: ${captureDetails?.amount?.value} ${captureDetails?.amount?.currency_code}`);
    }

    res.json({
      success: isCompleted,
      orderId,
      status: capture.status,
      captureId: captureDetails?.id || '',
      amount: captureDetails?.amount?.value
        ? Number(captureDetails.amount.value)
        : null,
      currency: captureDetails?.amount?.currency_code || '',
      payerEmail: capture.payer?.email_address || '',
      createTime: capture.create_time || '',
    });
  } catch (err) {
    console.error('[支付] 捕获订单失败:', err.message);
    res.status(500).json({ error: '捕获支付失败', detail: err.message });
  }
});

/**
 * GET /api/payments/order/:orderId
 * 查询订单状态
 */
app.get('/api/payments/order/:orderId', async (req, res) => {
  try {
    const { orderId } = req.params;
    const order = await paypal.getOrder(orderId);
    res.json({
      orderId: order.id,
      status: order.status,
      amount: order.purchase_units?.[0]?.amount?.value,
      currency: order.purchase_units?.[0]?.amount?.currency_code,
      createTime: order.create_time,
    });
  } catch (err) {
    console.error('[支付] 查询订单失败:', err.message);
    res.status(500).json({ error: '查询订单失败', detail: err.message });
  }
});

/**
 * GET /api/payments/history
 * 查询支付记录（可选 username 参数过滤）
 * Query: ?username=xxx
 */
app.get('/api/payments/history', (req, res) => {
  const { username } = req.query;
  let records;
  if (username) {
    records = store.findByUsername(username);
  } else {
    records = store.getAll();
  }
  res.json({ success: true, records });
});

/**
 * GET /api/payments/membership/:username
 * 查询用户是否为付费会员（基于服务器支付记录）
 */
app.get('/api/payments/membership/:username', (req, res) => {
  const { username } = req.params;
  const isMember = store.isMember(username);
  const records = store.findByUsername(username);
  res.json({
    username,
    isMember,
    paidOrders: records.filter(r => r.status === 'COMPLETED').length,
    totalOrders: records.length,
  });
});

/**
 * GET /api/payments/status
 * 支付服务状态
 */
app.get('/api/payments/status', (req, res) => {
  const allRecords = store.getAll();
  const completedCount = allRecords.filter(r => r.status === 'COMPLETED').length;
  const totalAmount = allRecords
    .filter(r => r.status === 'COMPLETED')
    .reduce((sum, r) => sum + (r.amount || 0), 0);

  res.json({
    mode: paypalConfig.mode,
    price: paypalConfig.membershipPrice,
    currency: paypalConfig.membershipCurrency,
    totalOrders: allRecords.length,
    completedPayments: completedCount,
    totalRevenue: totalAmount,
    isSandbox: paypal.isSandbox(),
  });
});

// ============================================================
//  静态文件服务（保留原功能）
// ============================================================

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js':   'application/javascript; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif':  'image/gif',
  '.ico':  'image/x-icon',
  '.svg':  'image/svg+xml',
  '.woff': 'font/woff',
  '.woff2':'font/woff2',
  '.ttf':  'font/ttf',
};

app.get('*', (req, res) => {
  // API 路由由上面处理，不会走到这里
  let url = req.path;
  if (url === '/') url = '/index.html';

  const filePath = path.join(ROOT, url);

  // 防止目录穿越
  const normalized = path.normalize(filePath);
  if (!normalized.startsWith(ROOT)) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  const ext = path.extname(filePath);
  fs.readFile(filePath, (err, data) => {
    if (err) {
      // 如果是 SPA 路由，返回 index.html
      if (!path.extname(url)) {
        return res.sendFile(path.join(ROOT, 'index.html'));
      }
      return res.status(404).send('Not Found');
    }

    res.set({
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0',
      'Service-Worker-Allowed': '/',
    });
    res.end(data);
  });
});

// ============================================================
//  启动
// ============================================================

server.listen(PORT, () => {
  console.log('═══════════════════════════════════════════');
  console.log('  🌿 TCM Health App Server');
  console.log(`  📡 http://localhost:${PORT}`);
  console.log('───────────────────────────────────────────');
  console.log(`  💰 支付模式: ${paypalConfig.mode === 'sandbox' ? '🟡 沙箱测试' : '🟢 正式收款'}`);
  console.log(`  💵 会员价格: ${paypalConfig.membershipPrice} ${paypalConfig.membershipCurrency}`);
  console.log('───────────────────────────────────────────');
  console.log('  API 端点:');
  console.log(`  POST  /api/payments/create-order     创建订单`);
  console.log(`  POST  /api/payments/capture/:orderId  确认收款`);
  console.log(`  GET   /api/payments/order/:orderId    查询订单`);
  console.log(`  GET   /api/payments/history           支付记录`);
  console.log(`  GET   /api/payments/membership/:user  会员查询`);
  console.log(`  GET   /api/payments/status            服务状态`);
  console.log('═══════════════════════════════════════════');
});

// 优雅关闭
process.on('SIGINT', () => {
  console.log('\n🛑 关闭服务器...');
  server.close(() => process.exit(0));
});
process.on('SIGTERM', () => {
  server.close(() => process.exit(0));
});
