import React, { useEffect, useState } from "react";
import apiClient from "../axois/apiClient"; // путь к твоему apiClient
import "./Card.scss";

const Card = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    apiClient.get("/product")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="card-container">
      {products.map((product) => (
        <div className="card" key={product.id}>
          <img src={product.image} alt={product.name} />
          <h3 className="card-name">{product.name}</h3>
          <p className="card-price">
            {product.price} ₽
            {product.discount && <span className="card-discount"> -{product.discount}%</span>}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Card;
