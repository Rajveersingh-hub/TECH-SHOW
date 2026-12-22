const ApiResponse = require("../utils/ApiResponse");

const errorMiddleware = (err, req, res, next) => {

    if (err.name === "CastError") {
        return res.status(400).json(
            new ApiResponse(
                400,
                null,
                "Invalid resource ID"
            )
        );
    }

    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(statusCode).json(
        new ApiResponse(statusCode, null, message)
    );
};

module.exports = errorMiddleware;