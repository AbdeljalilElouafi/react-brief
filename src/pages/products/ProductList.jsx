import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';
import { useProducts } from '../../state/ProductContext';
import { Table } from '../../components/Table';
import { Pagination } from '../../components/Pagination';
import { formatCurrency } from '../../utils/formatters';

export const ProductList = () => {
    const { products, pagination, loading, error, fetchProducts, removeProduct } = useProducts();
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchProducts(0, searchTerm);
    }, [fetchProducts]);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchProducts(0, searchTerm);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Voulez-vous vraiment supprimer ce produit ?')) {
            try {
                await removeProduct(id);
            } catch (err) {
                alert(err.message);
            }
        }
    };

    const columns = [
        { header: 'Nom', accessor: 'name' },
        {
            header: 'Prix HT',
            render: (product) => formatCurrency(product.price)
        },
        {
            header: 'Stock',
            render: (product) => (
                <span style={{ color: product.stockQuantity > 10 ? 'var(--success)' : 'var(--warning)' }}>
                    {product.stockQuantity}
                </span>
            )
        },
        {
            header: 'Actions',
            render: (product) => (
                <div style={{ display: 'flex', gap: '8px' }}>
                    <Link to={`/products/${product.id}/edit`} className="btn btn-secondary" style={{ padding: '6px 10px' }}>
                        <Edit2 size={16} />
                    </Link>
                    <button onClick={() => handleDelete(product.id)} className="btn btn-danger" style={{ padding: '6px 10px' }}>
                        <Trash2 size={16} />
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="page-content">
            <div className="page-header">
                <h1 className="page-title">Produits</h1>
                <Link to="/products/new" className="btn btn-primary">
                    <Plus size={20} />
                    <span>Nouveau Produit</span>
                </Link>
            </div>

            <div className="glass-card" style={{ marginBottom: '24px' }}>
                <form onSubmit={handleSearch} style={{ display: 'flex', gap: '12px' }}>
                    <div style={{ flex: 1, position: 'relative' }}>
                        <Search size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Rechercher un produit..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ paddingLeft: '48px' }}
                        />
                    </div>
                    <button type="submit" className="btn btn-secondary">Rechercher</button>
                </form>
            </div>

            <div className="glass-card">
                {error && <div style={{ color: 'var(--danger)', marginBottom: '16px' }}>{error}</div>}
                {loading ? (
                    <div style={{ textAlign: 'center', padding: '40px' }}>Chargement...</div>
                ) : (
                    <>
                        <Table columns={columns} data={products} keyExtractor={(item) => item.id} />
                        <Pagination
                            currentPage={pagination.page}
                            totalPages={pagination.totalPages}
                            onPageChange={(page) => fetchProducts(page, searchTerm)}
                        />
                    </>
                )}
            </div>
        </div>
    );
};
