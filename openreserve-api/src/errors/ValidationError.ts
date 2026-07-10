import AppError from './AppError.js';

export interface ValidationIssue {
    field: string;
    message: string;
}

export default class ValidationError extends AppError {
    constructor(message: string, public readonly errors: ValidationIssue[]) {
        super(400, message);
    }
}