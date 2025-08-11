import React from 'react';
import ProductCard from '../ProductCard/ProductCard';
import './ProductList.css';
import product1Img from '../../assets/product1.png'; // Exemplo de imagem
import product2Img from '../../assets/product2.png';
import product3Img from '../../assets/product3.png'; 
import product4Img from '../../assets/product4.png'; 
import product5Img from '../../assets/product5.png'; 
import product6Img from '../../assets/product6.png'; 

const sampleProducts = [
  { id: 1, name: 'Volante Esportivo', price: 4500.00, image: product1Img },
  { id: 2, name: 'Aromatizante Automotivo', price: 28.00, image: product2Img },
  { id: 3, name: 'Escapamento de Corrida', price: 1300.00, image: product3Img },
  { id: 4, name: 'Boné Senna', price: 250.00, image: product4Img },
  { id: 5, name: 'Kit Limpeza Automotiva', price: 700.00, image: product5Img },
  { id: 6, name: 'Kit Ferramentas', price: 900.00, image: product6Img },
  // Adicione mais produtos conforme necessário
];

const ProductList = ({ onAddToCart }) => {
  return (
    <div className="product-list-container">
      <h2>Nossos Produtos</h2>
      <div className="product-list">
        {sampleProducts.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;