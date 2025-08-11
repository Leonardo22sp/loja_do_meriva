import React from 'react';
import Nav from '../Nav/Nav';
import './Header.css';
import logo from '../../assets/logo.png'; // Opcional

const Header = ({ onCartClick, onLoginClick }) => {
  return (
    <header className="main-header">
      <div className="logo-container">
        {logo && <img src={logo} alt="Logo da Loja" className="logo"/>}
        <h1>Loja do Meriva</h1>
      </div>
      <Nav onCartClick={onCartClick} onLoginClick={onLoginClick} />
    </header>
  );
};

export default Header;