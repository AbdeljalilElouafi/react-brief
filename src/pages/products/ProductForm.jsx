import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { useProducts } from '../../state/ProductContext';
import { productService } from '../../services/productService';

export const ProductForm = () => {
    const { id } = useParams();
    const isEdit = Boolean(id);
    const navigate = useNavigate();
    const { addProduct, editProduct } = useProducts();

    const [formData, setFormData] = useState({
        name: '',
        price: '',
        stockQuantity: ''
    });
    const [loading, setLoading] = useState(isEdit);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (isEdit) {
            const fetchProduct = async () => {
                try {
                    const product = await productService.getProductById(id);
                    setFormData({
                        name: product.name,
                        price: product.price,
                        stockQuantity: product.stockQuantity
                    });
                } catch (err) {
                    setError(err.response?.data?.message || 'Erreur lors de la récupération du produit');
                } finally {
                    setLoading(false);
                }
            };
            fetchProduct();
        }
    }, [id, isEdit]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        try {
            if (isEdit) {
                await editProduct(id, formData);
            } else {
                await addProduct(formData);
            }
            navigate('/products');
        } catch (err) {
            setError(err.message);
        }
    };

    if (loading) {
        return <div className="page-content"><div style={{ textAlign: 'center', padding: '40px' }}>Chargement...</div></div>;
    }

    return (
        <div className="page-content">
            <div className="page-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <Link to="/products" className="btn btn-secondary" style={{ padding: '8px' }}>
                        <ArrowLeft size={20} />
                    </Link>
                    <h1 className="page-title">{isEdit ? 'Modifier le Produit' : 'Nouveau Produit'}</h1>
                </div>
            </div>

            <div className="glass-card" style={{ maxWidth: '600px', margin: '0 auto' }}>
                {error && <div style={{ color: 'white', background: 'var(--danger)', padding: '12px', borderRadius: '8px', marginBottom: '20px' }}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Nom du produit</label>
                        <input
                            type="text"
                            name="name"
                            className="form-control"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="Ex: iPhone 14 Pro"
                        />
                    </div>

                    <div className="form-group">
                        <label>Prix HT (DH)</label>
                        <input
                            type="number"
                            step="0.01"
                            min="0"
                            name="price"
                            className="form-control"
                            value={formData.price}
                            onChange={handleChange}
                            required
                            placeholder="Ex: 9999.99"
                        />
                    </div>

                    <div className="form-group">
                        <label>Stock</label>
                        <input
                            type="number"
                            min="0"
                            name="stockQuantity"
                            className="form-control"
                            value={formData.stockQuantity}
                            onChange={handleChange}
                            required
                            placeholder="Ex: 50"
                        />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '32px' }}>
                        <Link to="/products" className="btn btn-secondary">Annuler</Link>
                        <button type="submit" className="btn btn-primary">
                            <Save size={18} />
                            <span>Enregistrer</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
