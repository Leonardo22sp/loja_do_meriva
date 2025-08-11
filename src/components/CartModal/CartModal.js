import React from 'react';
import './CartModal.css';

const CartModal = ({ isOpen, onClose, cartItems }) => {
  if (!isOpen) return null;

  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>X</button>
        <h2>Carrinho de Compras</h2>
        {cartItems.length === 0 ? (
          <p>Seu carrinho está vazio.</p>
        ) : (
          <>
            <ul>
              {cartItems.map((item, index) => (
                <li key={index}>
                  {item.name} - R$ {item.price.toFixed(2)}
                </li>
              ))}
            </ul>
            <hr />
            <p className="cart-total">Total: R$ {total.toFixed(2)}</p>
          </>
        )}
      </div>
    </div>
  );
};

export default CartModal;