import React, { createContext, useState, useCallback, useContext } from 'react';
import { productService } from '../services/productService';

const ProductContext = createContext();

export const useProducts = () => {
    return useContext(ProductContext);
};

export const ProductProvider = ({ children }) => {
    const [products, setProducts] = useState([]);
    const [pagination, setPagination] = useState({
        page: 0,
        size: 10,
        totalElements: 0,
        totalPages: 0
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchProducts = useCallback(async (page = 0, search = '') => {
        setLoading(true);
        setError(null);
        try {
            const data = await productService.getProducts({ page, size: pagination.size, search });
            // Spring data returns "content" for list and pagination details
            if (data.content) {
                setProducts(data.content);
                setPagination({
                    page: data.number,
                    size: data.size,
                    totalElements: data.totalElements,
                    totalPages: data.totalPages
                });
            } else {
                setProducts(data);
            }
        } catch (err) {
            setError(err.response?.data?.message || err.message || 'Error fetching products');
            console.error("Failed to fetch products", err);
        } finally {
            setLoading(false);
        }
    }, [pagination.size]);

    const addProduct = async (productData) => {
        setLoading(true);
        setError(null);
        try {
            await productService.createProduct(productData);
            await fetchProducts(0); // Refresh list
            return true;
        } catch (err) {
            const msg = err.response?.data?.message || 'Error adding product';
            setError(msg);
            throw new Error(msg);
        } finally {
            setLoading(false);
        }
    };

    const editProduct = async (id, productData) => {
        setLoading(true);
        setError(null);
        try {
            await productService.updateProduct(id, productData);
            await fetchProducts(pagination.page); // Refresh list
            return true;
        } catch (err) {
            const msg = err.response?.data?.message || 'Error updating product';
            setError(msg);
            throw new Error(msg);
        } finally {
            setLoading(false);
        }
    };

    const removeProduct = async (id) => {
        setLoading(true);
        setError(null);
        try {
            await productService.deleteProduct(id);
            await fetchProducts(pagination.page); // Refresh list
            return true;
        } catch (err) {
            const msg = err.response?.data?.message || 'Error deleting product';
            setError(msg);
            throw new Error(msg);
        } finally {
            setLoading(false);
        }
    };

    const value = {
        products,
        pagination,
        loading,
        error,
        fetchProducts,
        addProduct,
        editProduct,
        removeProduct
    };

    return (
        <ProductContext.Provider value={value}>
            {children}
        </ProductContext.Provider>
    );
};
