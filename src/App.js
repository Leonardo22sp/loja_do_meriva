import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import ProductList from './components/ProductList/ProductList';
import LoginModal from './components/LoginModal/LoginModal';
import CartModal from './components/CartModal/CartModal';
import './App.css';

// Páginas simples para demonstração
const HomePage = () => <div className="page-content"><h2>Bem-vindo à nossa loja!</h2></div>;
const ProductsPage = ({ onAddToCart }) => <div className="page-content"><ProductList onAddToCart={onAddToCart} /></div>;

function App() {
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);
  const [isCartModalOpen, setCartModalOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (product) => {
    setCartItems((prevItems) => [...prevItems, product]);
    alert(`${product.name} adicionado ao carrinho!`);
  };

  return (
    <Router>
      <div className="app-container">
        <Header 
          onCartClick={() => setCartModalOpen(true)}
          onLoginClick={() => setLoginModalOpen(true)}
        />
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/produtos" element={<ProductsPage onAddToCart={handleAddToCart} />} />
          </Routes>
        </main>
        
        <LoginModal 
          isOpen={isLoginModalOpen} 
          onClose={() => setLoginModalOpen(false)} 
        />
        
        <CartModal 
          isOpen={isCartModalOpen} 
          onClose={() => setCartModalOpen(false)} 
          cartItems={cartItems}
        />

        <Footer />
      </div>
    </Router>
  );
}

export default App;