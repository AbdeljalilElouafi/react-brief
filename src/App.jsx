import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { Package, Users, ShoppingCart, LayoutDashboard } from 'lucide-react';
import { ProductProvider } from './state/ProductContext';
import { ProductList } from './pages/products/ProductList';
import { ProductForm } from './pages/products/ProductForm';
import './index.css';

// Placeholder Pages
const ClientList = () => <div className="page-content"><h2>Clients</h2><p>Feature not implemented in this scope.</p></div>;
const OrderList = () => <div className="page-content"><h2>Orders</h2><p>Feature not implemented in this scope.</p></div>;

const Layout = ({ children }) => {
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="logo">
          <h2>Smart<span className="accent">Shop</span></h2>
        </div>
        <nav className="nav-menu">
          <Link to="/" className="nav-item">
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </Link>
          <Link to="/products" className="nav-item active">
            <Package size={20} />
            <span>Products</span>
          </Link>
          <Link to="/clients" className="nav-item">
            <Users size={20} />
            <span>Clients</span>
          </Link>
          <Link to="/orders" className="nav-item">
            <ShoppingCart size={20} />
            <span>Orders</span>
          </Link>
        </nav>
      </aside>
      <main className="main-content">
        <header className="topbar">
          <div className="user-profile">
            <div className="avatar">A</div>
            <span>Admin User</span>
          </div>
        </header>
        <div className="content-area">
          {children}
        </div>
      </main>
    </div>
  );
};

function App() {
  return (
    <ProductProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Navigate to="/products" replace />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/products/new" element={<ProductForm />} />
            <Route path="/products/:id/edit" element={<ProductForm />} />
            <Route path="/clients" element={<ClientList />} />
            <Route path="/orders" element={<OrderList />} />
          </Routes>
        </Layout>
      </Router>
    </ProductProvider>
  );
}

export default App;
