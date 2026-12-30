const http = require('http');
const fs = require('fs');
const path = require('path');

const routes = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/app.js': ['app.js', 'application/javascript; charset=utf-8'],
  '/style.css': ['style.css', 'text/css; charset=utf-8'],
  '/finance-app-source.zip': ['finance-app-source.zip', 'application/zip'],
};

http.createServer((req, res) => {
  res.setHeader('Content-Security-Policy', 'frame-ancestors *');
  const route = routes[req.url.split('?')[0]];
  if (!route) {
    res.writeHead(404);
    return res.end('Not found');
  }
  const [name, contentType] = route;
  const stream = fs.createReadStream(path.join(__dirname, 'public', name));
  stream.on('error', () => {
    if (!res.headersSent) res.writeHead(404);
    res.end('Not found');
  });
  res.setHeader('Content-Type', contentType);
  if (contentType === 'application/zip') {
    res.setHeader('Content-Disposition', 'attachment; filename="finance-app-source.zip"');
    res.setHeader('Cache-Control', 'no-store');
  }
  stream.pipe(res);
}).listen(3000, '0.0.0.0', () => {
  console.log('Listening on 0.0.0.0:3000');
});
