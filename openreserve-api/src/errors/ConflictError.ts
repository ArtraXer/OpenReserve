import AppError from './AppError.js';

export default class ConflictError extends AppError {
    constructor(message: string) {
        super(409, message);
    }
}