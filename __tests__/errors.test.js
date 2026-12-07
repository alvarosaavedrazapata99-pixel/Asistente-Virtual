import { test } from 'node:test';
import assert from 'node:assert';
import {
  AppError,
  ValidationError,
  DuplicateError,
  DatabaseError,
  handleError
} from '../utils/errors.js';

test('Error - AppError con mensaje', () => {
  const error = new AppError('Test error', 400, 'TEST_ERROR');
  assert.strictEqual(error.message, 'Test error');
  assert.strictEqual(error.statusCode, 400);
  assert.strictEqual(error.code, 'TEST_ERROR');
});

test('Error - ValidationError', () => {
  const error = new ValidationError('Invalid input');
  assert.strictEqual(error.statusCode, 400);
  assert.strictEqual(error.code, 'VALIDATION_ERROR');
});

test('Error - DuplicateError', () => {
  const error = new DuplicateError();
  assert.strictEqual(error.statusCode, 409);
  assert.strictEqual(error.code, 'DUPLICATE_ERROR');
});

test('Error - DatabaseError', () => {
  const error = new DatabaseError();
  assert.strictEqual(error.statusCode, 500);
  assert.strictEqual(error.code, 'DATABASE_ERROR');
});

test('Error - handleError con AppError', () => {
  const mockRes = {
    writeHead(status, headers) {
      this.status = status;
      this.headers = headers;
    },
    end(data) {
      this.body = data;
    },
  };

  const error = new ValidationError('Bad input');
  handleError(mockRes, error);

  assert.strictEqual(mockRes.status, 400);
  const body = JSON.parse(mockRes.body);
  assert.strictEqual(body.success, false);
  assert.strictEqual(body.code, 'VALIDATION_ERROR');
});

test('Error - handleError con error genérico', () => {
  const mockRes = {
    writeHead(status, headers) {
      this.status = status;
      this.headers = headers;
    },
    end(data) {
      this.body = data;
    },
  };

  const error = new Error('Generic error');
  handleError(mockRes, error, 500, 'Server error');

  assert.strictEqual(mockRes.status, 500);
  const body = JSON.parse(mockRes.body);
  assert.strictEqual(body.error, 'Server error');
});

test('Error - Herencia correcta', () => {
  const error = new DuplicateError();
  assert(error instanceof AppError);
  assert(error instanceof Error);
});
