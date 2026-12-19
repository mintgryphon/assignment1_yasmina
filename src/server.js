
const http = require("http");
const { router } = require("./router");
const { sendJson } = require("./utils");

const PORT = 3000;


const server = http.createServer(async (req, res) => {
    try {
        await router(req, res);
    } catch (error) {
        console.error("Server error:", error);

        const statusCode = error.status || 500;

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
