const http = require("http");
const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const server = http.createServer(async (req, res) => {
  if (req.url === "/health") {
    try {
      const { rows } = await pool.query("SELECT NOW() AS time");
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ status: "ok", db_time: rows[0].time }));
    } catch (err) {
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ status: "error", message: err.message }));
    }
  } else {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("test app running\n");
  }
});

const port = process.env.PORT || 3000;
server.listen(port, () => console.log(`listening on :${port}`));
