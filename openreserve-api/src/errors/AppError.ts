export default class AppError extends Error {
    constructor(public readonly statusCode: number, message: string) {
        super(message);

        //Object.setPrototypeOf(this, new.target.prototype);

        this.statusCode = statusCode;
        this.name = this.constructor.name;
    }
}