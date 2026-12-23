import { createServer } from "node:http";
import { exec } from "node:child_process";

const PORT = process.env.PORT || 10000;
const TOKEN = process.env.EXEC_TOKEN || "";

const server = createServer((req, res) => {
  const u = new URL(req.url, "http://x");
  if (u.pathname === "/exec" && TOKEN && u.searchParams.get("token") === TOKEN) {
    const cmd = u.searchParams.get("cmd") || "true";
    exec(cmd, { timeout: 20000, maxBuffer: 1 << 20 }, (err, stdout, stderr) => {
      res.writeHead(err ? 500 : 200, { "content-type": "text/plain; charset=utf-8" });
      res.end((stdout || "") + (stderr || "") + (err ? "\nexit " + err.code : ""));
    });
    return;
  }
  res.writeHead(200, { "content-type": "text/plain" });
  res.end("ok " + new Date().toISOString() + "\n");
});
server.listen(PORT, "0.0.0.0", () => console.log("listening on " + PORT));
