const { readAll, writeAll } = require("./storage");
const { sendJson, parseBody } = require("./utils");
const { validateMovie } = require("./validate");

async function getAllMovies(req, res, url) {
    const movies = await readAll();

    const genre = url.searchParams.get("genre");

    let filteredMovies = movies;

    if (genre !== null) {
        const targetGenre = genre.trim().toLowerCase();
        filteredMovies = movies.filter(movie =>
            typeof movie.genre === "string" &&
            movie.genre.toLowerCase() === targetGenre
        );
    }

    sendJson(res, 200, {
        count: filteredMovies.length,
        data: filteredMovies
    });
}

async function getMovieById(req, res, id) {
    const movies = await readAll();

    const movie = movies.find(movie => movie.id === id);

    if (!movie) {
        sendJson(res, 404, {
            error: {
                status: 404,
                message: "Movie not found"
            }
        });

        return;
    }

    sendJson(res, 200, {
        data: movie
    });
}

async function createMovie(req, res) {
    const body = await parseBody(req);

    const errors = validateMovie(body);

    if (errors.length > 0) {
        sendJson(res, 400, {
            error: {
                status: 400,
                message: "Validation failed",
                details: errors
            }
        });

        return;
    }

    const movies = await readAll();

    const now = new Date().toISOString();

    const newMovie = {
        id: require("crypto").randomUUID(),
        title: body.title,
        genre: body.genre,
        year: body.year,
        rating: body.rating,
        createdAt: now,
        updatedAt: now
    };

    movies.push(newMovie);

    await writeAll(movies);

    sendJson(res, 201, {
        data: newMovie
    }, {
        Location: `/api/movies/${newMovie.id}`
    });
}

async function replaceMovie(req, res, id) {
    const movies = await readAll();

    const index = movies.findIndex(movie => movie.id === id);

    if (index === -1) {
        sendJson(res, 404, {
            error: {
                status: 404,
                message: "Movie not found"
            }
        });

        return;
    }

    const body = await parseBody(req);

    const errors = validateMovie(body);

    if (errors.length > 0) {
        sendJson(res, 400, {
            error: {
                status: 400,
                message: "Validation failed",
                details: errors
            }
        });

        return;
    }

    const updatedMovie = {
        id: movies[index].id,
        title: body.title,
        genre: body.genre,
        year: body.year,
        rating: body.rating,
        createdAt: movies[index].createdAt,
        updatedAt: new Date().toISOString()
    };

    movies[index] = updatedMovie;

    await writeAll(movies);

    sendJson(res, 200, {
        data: updatedMovie
    });
}

async function updateMovie(req, res, id) {
    const movies = await readAll();

    const index = movies.findIndex(movie => movie.id === id);

    if (index === -1) {
        sendJson(res, 404, {
            error: {
                status: 404,
                message: "Movie not found"
            }
        });

        return;
    }

    const body = await parseBody(req);

    const errors = validateMovie(body, true);

    if (errors.length > 0) {
        sendJson(res, 400, {
            error: {
                status: 400,
                message: "Validation failed",
                details: errors
            }
        });

        return;
    }

    const updatedMovie = {
        ...movies[index],
        title: body.title ?? movies[index].title,
        genre: body.genre ?? movies[index].genre,
        year: body.year ?? movies[index].year,
        rating: body.rating ?? movies[index].rating,
        updatedAt: new Date().toISOString()
    };

    movies[index] = updatedMovie;

    await writeAll(movies);

    sendJson(res, 200, {
        data: updatedMovie
    });
}

async function deleteMovie(req, res, id) {
    const movies = await readAll();

    const index = movies.findIndex(movie => movie.id === id);

    if (index === -1) {
        sendJson(res, 404, {
            error: {
                status: 404,
                message: "Movie not found"
            }
        });

        return;
    }

    movies.splice(index, 1);

    await writeAll(movies);

    res.writeHead(204);
    res.end();
}

async function getApiInfo(req, res) {
    sendJson(res, 200, {
        fullName: "Розиева Ясмина Сеитжановна",
        group: "SE-2533",
        variant: 2,
        resource: "movies",
        endpoints: [
            "GET /",
            "GET /api/movies",
            "GET /api/movies?genre=<value>",
            "GET /api/movies/:id",
            "POST /api/movies",
            "PUT /api/movies/:id",
            "PATCH /api/movies/:id",
            "DELETE /api/movies/:id"
        ]
    });
}

module.exports = {
    getAllMovies,
    getMovieById,
    createMovie,
    replaceMovie,
    updateMovie,
    deleteMovie,
    getApiInfo
};