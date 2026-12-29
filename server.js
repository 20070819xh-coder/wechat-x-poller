const http = require('http');

const port = Number(process.env.PORT) || 3000;
const xCheckerEnabled = process.env.X_CHECKER_ENABLED === 'true';

if (!xCheckerEnabled) {
  console.log('X checker disabled');
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/health' || url.pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      ok: true,
      service: 'wechat-x-poller',
      xChecker: xCheckerEnabled ? 'enabled' : 'disabled',
      time: new Date().toISOString(),
    }));
    return;
  }
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ ok: false, error: 'not found' }));
});

server.listen(port, '0.0.0.0', () => {
  console.log('wechat-x-poller listening on port ' + port);
});
