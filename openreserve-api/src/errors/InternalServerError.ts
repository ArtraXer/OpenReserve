import AppError from './AppError.js';

export default class InternalServerError extends AppError {
    constructor(message: string) {
        super(500, message);
    }
}