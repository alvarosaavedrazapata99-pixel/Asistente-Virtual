import { test } from 'node:test';
import assert from 'node:assert';
import { validateLead, sanitize } from '../utils/validation.js';

test('Validation - Email válido', () => {
  const result = validateLead({
    email: 'test@example.com',
    phone: '+51987654321',
    business: 'Café Raíces',
    source: 'web',
  });
  assert.strictEqual(result.success, true);
  assert.strictEqual(result.data.email, 'test@example.com');
});

test('Validation - Email inválido', () => {
  const result = validateLead({
    email: 'invalid-email',
    phone: '+51987654321',
    business: 'Café Raíces',
  });
  assert.strictEqual(result.success, false);
  assert.match(result.error, /Email inválido/i);
});

test('Validation - Phone Perú correcto', () => {
  const result = validateLead({
    email: 'test@example.com',
    phone: '+51987654321',
    business: 'Café Raíces',
  });
  assert.strictEqual(result.success, true);
  assert.strictEqual(result.data.phone, '+51987654321');
});

test('Validation - Phone inválido (formato)', () => {
  const result = validateLead({
    email: 'test@example.com',
    phone: '1234567890',
    business: 'Café Raíces',
  });
  assert.strictEqual(result.success, false);
});

test('Validation - Business requerido', () => {
  const result = validateLead({
    email: 'test@example.com',
    phone: '+51987654321',
    business: 'A',
  });
  assert.strictEqual(result.success, false);
});

test('Validation - Source default', () => {
  const result = validateLead({
    email: 'test@example.com',
    phone: '+51987654321',
    business: 'Café Raíces',
  });
  assert.strictEqual(result.data.source, 'web');
});

test('Sanitize - Remover tags HTML', () => {
  const result = sanitize('<script>alert("xss")</script>Café Raíces');
  assert.strictEqual(result, 'script>alert("xss")/scriptCafé Raíces');
});

test('Sanitize - Trim y longitud', () => {
  const result = sanitize('   Café   ');
  assert.strictEqual(result, 'Café');
});

test('Sanitize - Limitar a 200 chars', () => {
  const longString = 'a'.repeat(300);
  const result = sanitize(longString);
  assert.strictEqual(result.length, 200);
});
