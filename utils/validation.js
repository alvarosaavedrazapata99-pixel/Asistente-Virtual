import { z } from 'zod';

export const LeadSchema = z.object({
  email: z
    .string()
    .email('Email inválido')
    .max(100, 'Email muy largo'),

  phone: z
    .string()
    .regex(/^\+?51[0-9]{9}$/, 'Teléfono peruano inválido (formato: +51XXXXXXXXX)')
    .max(15),

  business: z
    .string()
    .min(2, 'Negocio requerido')
    .max(200, 'Negocio muy largo'),

  source: z
    .enum(['web', 'instagram', 'whatsapp'])
    .default('web'),
});

export function validateLead(data) {
  try {
    return {
      success: true,
      data: LeadSchema.parse(data),
    };
  } catch (error) {
    return {
      success: false,
      error: error.errors[0]?.message || 'Validación fallida',
      details: error.errors,
    };
  }
}

export function sanitize(str) {
  if (!str) return '';
  return str
    .trim()
    .substring(0, 200)
    .replace(/[<>]/g, '');
}
