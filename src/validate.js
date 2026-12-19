
function validateMovie(data, isPartial = false) {
    const errors = [];

    const requiredFields = ["title", "genre", "year", "rating"];

    if (!isPartial) {
        for (const field of requiredFields) {
            if (!(field in data)) {
                errors.push(`${field} is required`);
            }
        }
    }

    if ("title" in data) {
        if (typeof data.title !== "string" || data.title.trim() === "") {
            errors.push("title must be a non-empty string");
        }
    }

    if ("genre" in data) {
        if (typeof data.genre !== "string" || data.genre.trim() === "") {
            errors.push("genre must be a non-empty string");
        }
    }

    if ("year" in data) {
        const currentYear = new Date().getFullYear();

        if (
            !Number.isInteger(data.year) || data.year < 1888 || data.year > currentYear
        ) {
            errors.push(`year must be an integer between 1888 and ${currentYear}`);
        }
    }

    if ("rating" in data) {
        if (
            typeof data.rating !== "number" ||
            !Number.isFinite(data.rating) ||
            data.rating < 0 ||
            data.rating > 10
        ) {
            errors.push("rating must be a number between 0 and 10");
        }
    }

    return errors;
}


module.exports = {
    validateMovie
};
