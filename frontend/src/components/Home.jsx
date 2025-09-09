import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import ProductCardDetails from "./ProductCardDetails";
import Navbar from "./Navbar";

function Home() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await axios.get("http://localhost:5000/api/products", {
          headers: { Authorization: token }
        });
        setProducts(res.data);
      } catch {
        alert("Unauthorized! Please login again.");
        navigate("/");
      }
    };
    fetchProducts();
  }, [navigate]);

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h2 className="text-center mb-4">Available Products</h2>
        <div className="row">
          {products.map((p) => (
            <div key={p.id} className="col-md-3 mb-4">
              <ProductCardDetails product={p} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;
