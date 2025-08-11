import React from 'react';
import { Link } from 'react-router-dom';
import './Nav.css';

const Nav = ({ onCartClick, onLoginClick }) => {
  return (
    <nav className="main-nav">
      <ul>
        <li><Link to="/">Início</Link></li>
        <li><Link to="/produtos">Produtos</Link></li>
        <li><a href="#" onClick={onCartClick}>Carrinho</a></li>
        <li><a href="#" onClick={onLoginClick}>Login</a></li>
      </ul>
    </nav>
  );
};

export default Nav;