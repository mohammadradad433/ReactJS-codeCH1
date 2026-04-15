function ProductsList() {

  const products = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Phone" },
    { id: 3, name: "Tablet" }
  ];

  return (
    <div>
      <h1>Products</h1>

      <ul>
        {products.map(p => (
          <li key={p.id}>
            {p.name}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default ProductsList;