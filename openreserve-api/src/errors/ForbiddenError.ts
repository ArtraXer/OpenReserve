import AppError from './AppError.js';

export default class ForbiddenError extends AppError {
    constructor(message: string) {
        super(403, message);
    }
}