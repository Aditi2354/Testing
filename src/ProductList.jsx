// ProductList.jsx
import { products } from "./products";

export default function ProductComponent() {
  return (
    <div>
      <h1>Product List</h1>

      {products.map((item) => (
        <span key={item.id}>
          <p>{item.name}</p>
          <p>{item.price}</p>
        </span>
      ))}
    </div>
  );
}