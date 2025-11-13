const http = require("http");

const sunucu = http.createServer(function (istek, yanit) {
  yanit.writeHead(200, { "Content-Type": "text/plain" });
  yanit.end("Merhaba dünya! Bu Termux üzerinden çalışan bir Node.js sunucusudur!!\n");
});

sunucu.listen(3000, function () {
  console.log("Sunucu 3000 numaralı portta çalışıyor!");
});

