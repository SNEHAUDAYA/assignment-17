import React from "react";
import "./ProductCardDetails.css";

function ProductCardDetails({ product }) {
  return (
    <div className="card product-card">
      <div className="card-body text-center">
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text">₹{product.price}</p>
        <button className="btn btn-primary">Buy Now</button>
      </div>
    </div>
  );
}

export default ProductCardDetails;
