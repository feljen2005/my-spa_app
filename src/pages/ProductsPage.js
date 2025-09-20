import React from "react";
import { Link } from "react-router-dom";
const products = [
  {
    id: "1",
    name: "Laptop Pro",
    price: 1200,
  },
  {
    id: "2",
    name: "Mechanical Keyboard",
    price: 150,
  },
  {
    id: "3",
    name: "Gaming Mouse",
    price: 75,
  },
];
function ProductsPage() {
  return (
    <div>
      <h2>Our Products</h2>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <Link to={`/products/${product.id}`}>
              {product.name} - ${product.price}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default ProductsPage;
