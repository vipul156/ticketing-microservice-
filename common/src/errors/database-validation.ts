import { CustomError } from "./custom-error.js";

export class DatabaseConnectionError extends CustomError {
    reason: string;
    statusCode: number;
    constructor() {
        super("Error connecting to database");
        this.reason = "Error connecting to database";
        this.statusCode = 500;
        Object.setPrototypeOf(this, DatabaseConnectionError.prototype);
    }
    
    serializeErrors() {
        return [{ message: this.reason }];
    }
}
