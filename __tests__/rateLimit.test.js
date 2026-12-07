import { test } from 'node:test';
import assert from 'node:assert';
import { rateLimit } from '../middleware/rateLimit.js';

// Mock response object
function createMockResponse() {
  const headers = {};
  return {
    setHeader(key, value) {
      headers[key] = value;
    },
    writeHead(status, contentType) {
      this.statusCode = status;
      this.contentType = contentType;
    },
    end(data) {
      this.data = data;
    },
    getHeaders() {
      return headers;
    },
  };
}

// Mock request object
function createMockRequest(ip = '127.0.0.1') {
  return {
    socket: { remoteAddress: ip },
  };
}

test('Rate Limit - Primera solicitud permitida', () => {
  const req = createMockRequest();
  const res = createMockResponse();

  const result = rateLimit(req, res);
  assert.strictEqual(result, true);
});

test('Rate Limit - 5 solicitudes permitidas', () => {
  const req = createMockRequest('192.168.1.100');

  for (let i = 0; i < 5; i++) {
    const res = createMockResponse();
    const result = rateLimit(req, res);
    assert.strictEqual(result, true, `Solicitud ${i + 1} debería pasar`);
  }
});

test('Rate Limit - 6ta solicitud bloqueada', () => {
  const req = createMockRequest('192.168.1.101');

  // Permitir 5
  for (let i = 0; i < 5; i++) {
    const res = createMockResponse();
    rateLimit(req, res);
  }

  // 6ta debe ser bloqueada
  const res = createMockResponse();
  const result = rateLimit(req, res);
  assert.strictEqual(result, false);
  assert.strictEqual(res.statusCode, 429);
});

test('Rate Limit - Different IPs tienen límites separados', () => {
  const req1 = createMockRequest('192.168.1.1');
  const req2 = createMockRequest('192.168.1.2');

  // Bloquear IP1
  for (let i = 0; i < 5; i++) {
    const res = createMockResponse();
    rateLimit(req1, res);
  }

  // IP2 debe poder enviar (no está bloqueada)
  const res2 = createMockResponse();
  const result = rateLimit(req2, res2);
  assert.strictEqual(result, true);
});

test('Rate Limit - Headers incluyen información', () => {
  const req = createMockRequest('192.168.1.50');
  const res = createMockResponse();

  rateLimit(req, res);
  const headers = res.getHeaders();

  assert(headers['X-RateLimit-Remaining'] !== undefined);
  assert(headers['X-RateLimit-Reset'] !== undefined);
});
