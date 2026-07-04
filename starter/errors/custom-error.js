

class CustomAPIError extends Error {
    constructor(message, statusCode) {
        super(message) // this calls the constructor of the parent class (Error) and passes the message to it. This sets the message property of the error object.
        this.statusCode = statusCode
    }
}

const createCustomError = (msg, statusCode) => {
    return new CustomAPIError(msg, statusCode)
}

module.exports = {createCustomError, CustomAPIError}