class AppError extends Error {
  constructor(
    message: string,
    public statusCode = 500,
    public errors: unknown = null
  ) {
    super(message);

    this.name = this.constructor.name;

    Error.captureStackTrace(this, this.constructor);
  }
}
export default AppError;

export class UnauthorizedError extends AppError {
  constructor(message = "Unauthorized") {
    super(message, 401);
  }
}
