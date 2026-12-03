// Error con código HTTP, para lanzar desde controllers y middlewares
class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

module.exports = HttpError;
