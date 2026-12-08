import { Link, useParams } from "react-router-dom";

const products = [
  { id: 1, name: "Laptop", price: 800 },
  { id: 2, name: "Phone", price: 450 },
  { id: 3, name: "Headphones", price: 60 },
];

export function ProductList() {
  return (
    <div>
      <h4>Products</h4>
      <ul className="plain-list">
        {products.map((p) => (
          <li key={p.id}>
            <Link to={`/routing/products/${p.id}`}>{p.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) return <p className="error">No product with ID {id}.</p>;

  return (
    <div>
      <h4>{product.name}</h4>
      <p>Product ID: {product.id}</p>
      <p>Price: ${product.price}</p>
      <Link to="/routing/products">Back to products</Link>
    </div>
  );
}