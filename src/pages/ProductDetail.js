import React from "react";
import { useParams, useNavigate } from "react-router-dom";
const products = [
  // This should ideally come from a global state or API call
  {
    id: "1",
    name: "Laptop Pro",
    description: "Powerful laptop for professionals.",
    price: 1200,
  },
  {
    id: "2",
    name: "Mechanical Keyboard",
    description: "Tactile and responsive typing experience.",
    price: 150,
  },
  {
    id: "3",
    name: "Gaming Mouse",
    description: "High precision mouse for serious gamers.",
    price: 75,
  },
];
function ProductDetail() {
  const { id } = useParams();
  // Get the 'id' from the URL
  const navigate = useNavigate();
  // Hook to programmatically navigate
  const product = products.find((p) => p.id === id);
  if (!product) {
    return (
      <div>
        <h2>Product Not Found</h2>
        <button onClick={() => navigate("/products")}>Back to Products</button>
      </div>
    );
  }
  return (
    <div>
      <h2>{product.name}</h2>
      <p>
        <strong>Price:</strong> ${product.price}
      </p>
      <p>{product.description}</p>
      <button onClick={() => navigate("/products")}>Back to Products</button>
    </div>
  );
}
export default ProductDetail;
