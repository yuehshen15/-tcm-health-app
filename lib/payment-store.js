/**
 * 支付记录存储
 * 使用本地 JSON 文件记录所有支付交易
 */
const fs = require('fs');
const path = require('path');

class PaymentStore {
  constructor(filePath) {
    this.filePath = path.resolve(__dirname, '..', filePath);
    this._ensureFile();
  }

  _ensureFile() {
    const dir = path.dirname(this.filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, '[]', 'utf-8');
    }
  }

  _read() {
    try {
      return JSON.parse(fs.readFileSync(this.filePath, 'utf-8'));
    } catch {
      return [];
    }
  }

  _write(data) {
    fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2), 'utf-8');
  }

  /**
   * 添加一条支付记录
   */
  add(record) {
    const data = this._read();
    data.push({
      id: record.id,
      orderId: record.orderId,
      username: record.username,
      amount: record.amount,
      currency: record.currency,
      status: record.status,
      payerEmail: record.payerEmail || '',
      payerName: record.payerName || '',
      createTime: record.createTime || new Date().toISOString(),
      captureTime: record.captureTime || null,
      description: record.description || '',
    });
    this._write(data);
    return record;
  }

  /**
   * 更新支付记录（由 orderId 匹配）
   */
  updateByOrderId(orderId, updates) {
    const data = this._read();
    const idx = data.findIndex(r => r.orderId === orderId);
    if (idx === -1) return null;
    data[idx] = { ...data[idx], ...updates };
    this._write(data);
    return data[idx];
  }

  /**
   * 查询订单
   */
  findByOrderId(orderId) {
    const data = this._read();
    return data.find(r => r.orderId === orderId) || null;
  }

  /**
   * 查询用户的支付记录
   */
  findByUsername(username) {
    const data = this._read();
    return data.filter(r => r.username === username);
  }

  /**
   * 获取所有支付记录（倒序，最新在前）
   */
  getAll() {
    const data = this._read();
    return data.reverse();
  }

  /**
   * 检查用户是否已支付成为会员
   * 检查是否有 COMPLETED 状态的支付记录
   */
  isMember(username) {
    const data = this._read();
    return data.some(r => r.username === username && r.status === 'COMPLETED');
  }
}

module.exports = PaymentStore;
