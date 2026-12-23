require('http').createServer((req, res) => {
  let body = '';
  req.on('data', c => body += c);
  req.on('end', () => { console.log('ALERT', req.url, body); res.end('{"ok":true}'); });
}).listen(4000);