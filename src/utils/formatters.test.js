import { describe, it, expect } from 'vitest';
import { formatCurrency } from './formatters';

describe('formatCurrency', () => {
    it('doit arrondir les montants à 2 décimales', () => {
        expect(formatCurrency(10)).toBe('10.00 DH');
        expect(formatCurrency(10.5)).toBe('10.50 DH');
        expect(formatCurrency(10.555)).toBe('10.56 DH');
    });

    it('doit gérer les chaînes de caractères convertibles en nombres', () => {
        expect(formatCurrency('20.4')).toBe('20.40 DH');
    });

    it('doit retourner 0.00 DH pour des valeurs invalides', () => {
        expect(formatCurrency(NaN)).toBe('0.00 DH');
        expect(formatCurrency('invalid')).toBe('0.00 DH');
    });
});
