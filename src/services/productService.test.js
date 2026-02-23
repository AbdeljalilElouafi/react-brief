import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import MockAdapter from 'axios-mock-adapter';
import api from './api';
import { productService } from './productService';

describe('productService API', () => {
    let mock;

    beforeEach(() => {
        mock = new MockAdapter(api);
    });

    afterEach(() => {
        mock.reset();
    });

    it('doit construire correctement les paramètres pour getProducts', async () => {
        mock.onGet('/products').reply(config => {
            // Axios Mock Adapter converts URLSearchParams roughly, or we just check config.params
            expect(config.params.toString()).toContain('page=1');
            expect(config.params.toString()).toContain('size=20');
            expect(config.params.toString()).toContain('search=iphone');
            return [200, { content: [], number: 1, size: 20 }];
        });

        await productService.getProducts({ page: 1, size: 20, search: 'iphone' });
    });

    it('doit gérer les erreurs 422 (ex: stock insuffisant)', async () => {
        mock.onPost('/products').reply(422, { message: 'Stock insuffisant' });

        await expect(productService.createProduct({ name: 'Test', price: 10, stockQuantity: -1 }))
            .rejects.toThrow();
    });
});
