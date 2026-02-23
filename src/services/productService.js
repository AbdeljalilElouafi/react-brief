import api from './api';

export const productService = {
    getProducts: async ({ page = 0, size = 10, search = '' } = {}) => {
        // Spring Data pageable is 0-indexed
        const params = new URLSearchParams({ page, size });
        // In case the backend handles search param implicitly or via an updated controller
        if (search) {
            params.append('search', search);
        }
        const response = await api.get('/products', { params });
        return response.data;
    },

    getProductById: async (id) => {
        const response = await api.get(`/products/${id}`);
        return response.data;
    },

    createProduct: async (productData) => {
        const response = await api.post('/products', productData);
        return response.data;
    },

    updateProduct: async (id, productData) => {
        const response = await api.put(`/products/${id}`, productData);
        return response.data;
    },

    deleteProduct: async (id) => {
        const response = await api.delete(`/products/${id}`);
        return response.data;
    }
};
