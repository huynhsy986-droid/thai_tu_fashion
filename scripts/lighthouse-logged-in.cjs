// Đo Lighthouse cho trang cần đăng nhập (Giỏ hàng, Thanh toán) — issue #69.
// Bước 1: chạy Chrome có cổng debug:   google-chrome --headless=new --remote-debugging-port=9222 --user-data-dir=/tmp/lh-profile
// Bước 2: node scripts/lighthouse-logged-in.cjs [http://localhost:4000]   → đăng ký tài khoản thử, thêm 2 món vào giỏ
// Bước 3: npx lighthouse "http://localhost:4000/#cart" --port=9222 --disable-storage-reset [--preset=desktop]
//         (--disable-storage-reset giữ phiên đăng nhập và giỏ hàng, tương đương bỏ chọn "Clear storage" trong DevTools)
const { chromium } = require('../frontend/node_modules/@playwright/test');
const BASE = process.argv[2] || 'http://localhost:4000';
(async () => {
  const b = await chromium.connectOverCDP('http://localhost:9222');
  const p = await b.contexts()[0].newPage();
  await p.goto(`${BASE}/#register`); await p.waitForSelector('#au-name');
  await p.fill('#au-name', 'Khách Lighthouse');
  await p.fill('#au-email', `lh.${Date.now()}@test.thaitu.vn`);
  await p.fill('#au-pass', 'Matkhau123');
  await p.click('#au-submit'); await p.waitForURL((u) => !/register|login/.test(u.hash));
  for (const [id, size] of [['k01', 'M'], ['k11', 'M']]) {
    await p.goto(`${BASE}/#product-${id}`); await p.waitForSelector('[data-a=pdpSize]');
    await p.click(`[data-a=pdpSize][data-size="${size}"]`); await p.click('[data-a=pdpAdd]');
    await p.waitForSelector('.toast.cart-t');
  }
  console.log('Giỏ hàng:', await p.evaluate(() => S.cart.length), 'món — sẵn sàng đo #cart và #checkout');
  await p.close(); await b.close();
})();
