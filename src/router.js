const {
    getApiInfo,
    getAllMovies,
    getMovieById,
    createMovie,
    replaceMovie,
    updateMovie,
    deleteMovie
} = require("./handlers");

const { sendJson } = require("./utils");

async function router(req, res) {
    let url;

    try {
        url = new URL(req.url, "http://localhost");
    } catch {
        sendJson(res, 400, {
            error: {
                status: 400,
                message: "Invalid request URL"
            }
        });

        return;
    }

    const pathname = url.pathname.replace(/\/+$/, "") || "/";
    const parts = pathname.split("/").filter(Boolean);

    if (parts.length === 0) {
        if (req.method === "GET") {
            await getApiInfo(req, res);
            return;
        }

        res.setHeader("Allow", "GET");
        sendJson(res, 405, {
            error: {
                status: 405,
                message: "Method not allowed"
            }
        });
        return;
    }

    if (
        parts.length === 2 &&
        parts[0] === "api" &&
        parts[1] === "movies"
    ) {
        if (req.method === "GET") {
            await getAllMovies(req, res, url);
            return;
        }

        if (req.method === "POST") {
            await createMovie(req, res);
            return;
        }

        res.setHeader("Allow", "GET, POST");
        sendJson(res, 405, {
            error: {
                status: 405,
                message: "Method not allowed"
            }
        });
        return;
    }

    if (
        parts.length === 3 &&
        parts[0] === "api" &&
        parts[1] === "movies"
    ) {
        const id = parts[2];

        if (req.method === "GET") {
            await getMovieById(req, res, id);
            return;
        }

        if (req.method === "PUT") {
            await replaceMovie(req, res, id);
            return;
        }

        if (req.method === "PATCH") {
            await updateMovie(req, res, id);
            return;
        }

        if (req.method === "DELETE") {
            await deleteMovie(req, res, id);
            return;
        }

        res.setHeader("Allow", "GET, PUT, PATCH, DELETE");
        sendJson(res, 405, {
            error: {
                status: 405,
                message: "Method not allowed"
            }
        });
        return;
    }

    sendJson(res, 404, {
        error: {
            status: 404,
            message: "Route not found"
        }
    });
}

module.exports = {
    router
};