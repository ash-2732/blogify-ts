import { createServer } from "http";
const server = createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");
    if (req.url === "/") {
        res.writeHead(200);
        res.end(JSON.stringify({ message: "Hello, World!" }));
    }
});
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
//# sourceMappingURL=index.js.map