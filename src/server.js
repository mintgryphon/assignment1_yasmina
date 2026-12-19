
const http = require("http");
const { router } = require("./router");
const { sendJson } = require("./utils");

const PORT = Number(process.env.PORT) || 3000;

const server = http.createServer(async (req, res) => {
    const startTime = Date.now();

    res.on("finish", () => {
    const durationMs = Date.now() - startTime;

    console.log(
        `[${new Date().toISOString()}] ${req.method} ${req.url} ${res.statusCode} - ${durationMs}ms`
    );
    });

    try {
        await router(req, res);
    } catch (error) {
        if (res.headersSent) {
            res.end();
            return;
        }

        const statusCode = error.status && error.status >= 400 && error.status < 600
            ? error.status
            : 500;

        if (statusCode === 500) {
            console.error("Server error:", error);
        }

        sendJson(res, statusCode, {
            error: {
                status: statusCode,
                message: statusCode === 500
                    ? "Internal server error"
                    : error.message
            }
        });
    }
});

server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
