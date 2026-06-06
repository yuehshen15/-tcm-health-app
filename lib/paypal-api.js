/**
 * PayPal REST API 封装
 * 使用 Node.js 原生 fetch（Node 18+）
 * 实现：获取 Access Token → 创建订单 → 捕获订单
 */

const PAYPAL_API = {
  sandbox: 'https://api-m.sandbox.paypal.com',
  live: 'https://api-m.paypal.com',
};

class PayPalAPI {
  constructor(config) {
    this.clientId = config.clientId;
    this.secret = config.secret;
    this.mode = config.mode;
    this.baseUrl = PAYPAL_API[config.mode] || PAYPAL_API.live;
    this._accessToken = null;
    this._tokenExpires = 0;
  }

  /**
   * 获取 OAuth 2.0 Access Token（自动缓存 & 刷新）
   */
  async getAccessToken() {
    // 如果 token 还在有效期内（提前 60 秒刷新），直接返回缓存
    if (this._accessToken && Date.now() < this._tokenExpires - 60000) {
      return this._accessToken;
    }

    const auth = Buffer.from(`${this.clientId}:${this.secret}`).toString('base64');
    const response = await fetch(`${this.baseUrl}/v1/oauth2/token`, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: 'grant_type=client_credentials',
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(`PayPal OAuth 失败: ${response.status} ${err}`);
    }

    const data = await response.json();
    this._accessToken = data.access_token;
    // expires_in 是秒数，转毫秒
    this._tokenExpires = Date.now() + (data.expires_in * 1000);

    console.log(`[PayPal] ✓ Access Token 获取成功 (有效期 ${data.expires_in}s)`);
    return this._accessToken;
  }

  /**
   * 创建支付订单
   * @param {number|string} amount - 金额
   * @param {string} currency - 货币代码（USD, CNY 等）
   * @param {string} description - 订单描述
   * @param {string} returnUrl - 支付成功后跳转 URL
   * @param {string} cancelUrl - 取消支付后跳转 URL
   * @returns {object} - { id, status, links } PayPal 订单
   */
  async createOrder({ amount, currency, description, returnUrl, cancelUrl }) {
    const token = await this.getAccessToken();

    const orderData = {
      intent: 'CAPTURE',
      purchase_units: [{
        description: description || '',
        amount: {
          currency_code: currency || 'USD',
          value: String(amount),
        },
      }],
      payment_source: {
        paypal: {
          experience_context: {
            payment_method_preference: 'IMMEDIATE_PAYMENT_REQUIRED',
            landing_page: 'LOGIN',
            user_action: 'PAY_NOW',
            ...(returnUrl ? { return_url: returnUrl } : {}),
            ...(cancelUrl ? { cancel_url: cancelUrl } : {}),
          },
        },
      },
    };

    const response = await fetch(`${this.baseUrl}/v2/checkout/orders`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(orderData),
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(`PayPal 创建订单失败: ${response.status} ${err}`);
    }

    const order = await response.json();
    console.log(`[PayPal] ✓ 订单创建成功: ${order.id} | 金额: ${amount} ${currency}`);
    return order;
  }

  /**
   * 捕获（完成）支付
   * 在用户已批准付款后调用
   * @param {string} orderId - PayPal 订单 ID
   * @returns {object} - 捕获结果
   */
  async captureOrder(orderId) {
    const token = await this.getAccessToken();

    const response = await fetch(`${this.baseUrl}/v2/checkout/orders/${orderId}/capture`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(`PayPal 捕获订单失败: ${response.status} ${err}`);
    }

    const capture = await response.json();
    console.log(`[PayPal] ✓ 支付捕获成功: ${orderId} | 状态: ${capture.status}`);
    return capture;
  }

  /**
   * 查询订单状态
   * @param {string} orderId - PayPal 订单 ID
   * @returns {object} - 订单详情
   */
  async getOrder(orderId) {
    const token = await this.getAccessToken();

    const response = await fetch(`${this.baseUrl}/v2/checkout/orders/${orderId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(`PayPal 查询订单失败: ${response.status} ${err}`);
    }

    return await response.json();
  }

  /**
   * 校验是否为沙箱模式
   */
  isSandbox() {
    return this.mode === 'sandbox';
  }
}

module.exports = PayPalAPI;
