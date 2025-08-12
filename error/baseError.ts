export class BaseError extends Error {
    status: number
    errors: any
    constructor(status: number, message: string, errors: any) {
        super(message)
        this.status = status
        this.errors = errors
    }

    static BadRequest(status: number, message: string, errors: any[] = []) {
        return new BaseError(status, message, errors);
    }

    static UnAuthorized(message: string, errors: any[] = []) {
        return new BaseError(401, message, errors);
    }

    static PaymentRequired(message: string, errors: any[] = []) {
        return new BaseError(402, message, errors);
    }

    static Forbidden(message: string, errors: any[] = []) {
        return new BaseError(403, message, errors);
    }

    static NotFound(message: string, errors: any[] = []) {
        return new BaseError(404, message, errors);
    }

    static MethodNotAllowed(message: string, errors: any[] = []) {
        return new BaseError(405, message, errors);
    }

    static NotAcceptable(message: string, errors: any[] = []) {
        return new BaseError(406, message, errors);
    }

    static ProxyAuthRequired(message: string, errors: any[] = []) {
        return new BaseError(407, message, errors);
    }

    static RequestTimeout(message: string, errors: any[] = []) {
        return new BaseError(408, message, errors);
    }

    static Conflict(message: string, errors: any[] = []) {
        return new BaseError(409, message, errors);
    }

    static Gone(message: string, errors: any[] = []) {
        return new BaseError(410, message, errors);
    }

    static LengthRequired(message: string, errors: any[] = []) {
        return new BaseError(411, message, errors);
    }

    static PreconditionFailed(message: string, errors: any[] = []) {
        return new BaseError(412, message, errors);
    }

    static PayloadTooLarge(message: string, errors: any[] = []) {
        return new BaseError(413, message, errors);
    }

    static URITooLong(message: string, errors: any[] = []) {
        return new BaseError(414, message, errors);
    }

    static UnsupportedMediaType(message: string, errors: any[] = []) {
        return new BaseError(415, message, errors);
    }

    static RangeNotSatisfiable(message: string, errors: any[] = []) {
        return new BaseError(416, message, errors);
    }

    static ExpectationFailed(message: string, errors: any[] = []) {
        return new BaseError(417, message, errors);
    }

    static ImATeapot(message: string, errors: any[] = []) {
        return new BaseError(418, message, errors);
    }

    static UnprocessableEntity(message: string, errors: any[] = []) {
        return new BaseError(422, message, errors);
    }

    static TooManyRequests(message: string, errors: any[] = []) {
        return new BaseError(429, message, errors);
    }
}