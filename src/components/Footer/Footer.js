import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="main-footer">
      <p>&copy; 2025 Loja do Meriva. Todos os direitos reservados.</p>
      <div className="footer-info">
        <p>Contato: lojadomeriva@gmail.com</p>
        {/* Adicione links de redes sociais aqui se desejar */}
      </div>
    </footer>
  );
};

export default Footer;