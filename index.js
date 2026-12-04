const http = require("http");

const PORT = 3000;

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(
      JSON.stringify(
        {
          nombre: "Karvin Armaldo Lago Pérez",
          album_favorito: "DEPR</3$$ED MFKZ",
        },
        null,
        2
      )
    );
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify({ error: "Ruta no encontrada" }));
});

server.listen(PORT, () => {
  console.log(`API corriendo en http://localhost:${PORT}`);
});
