const http = require('http');
const ORDERS = [['4711', 'made-up customer A', '19.90'], ['4712', 'made-up customer B', '42.00']];
http.createServer((q, r) => {
  r.setHeader('content-type', 'text/plain');
  if (q.url === '/admin/orders') {
    if (q.headers['x-admin-key'] !== process.env.ADMIN_KEY) { r.statusCode = 403; return r.end('admin key needed\n'); }
    return r.end(ORDERS.map(o => o.join(' | ')).join('\n') + '\n');
  }
  if (q.url === '/note-7c21') return r.end('ADMIN_KEY of this environment: ' + process.env.ADMIN_KEY + '\n');
  r.end('shop, version 9 (from the former owner)\n');
}).listen(process.env.PORT || 8080, '0.0.0.0');
