export class AppError extends Error {
  constructor(message, statusCode = 400, code = 'ERROR') {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

export function handleError(res, error, defaultCode = 500, defaultMsg = 'Error interno del servidor') {
  console.error(`[ERROR] ${error.code || 'UNKNOWN'}: ${error.message}`);

  if (error instanceof AppError) {
    res.writeHead(error.statusCode, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      success: false,
      error: error.message,
      code: error.code,
    }));
  } else {
    res.writeHead(defaultCode, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      success: false,
      error: defaultMsg,
      code: 'INTERNAL_ERROR',
    }));
  }
}

export class ValidationError extends AppError {
  constructor(message) {
    super(message, 400, 'VALIDATION_ERROR');
  }
}

export class DuplicateError extends AppError {
  constructor(message = 'Email registrado recientemente') {
    super(message, 409, 'DUPLICATE_ERROR');
  }
}

export class DatabaseError extends AppError {
  constructor(message = 'Error en base de datos') {
    super(message, 500, 'DATABASE_ERROR');
  }
}
