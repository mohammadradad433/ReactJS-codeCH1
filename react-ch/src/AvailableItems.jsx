function AvailableItems() {

  const items = [
    { id: 1, name: "Laptop", available: true },
    { id: 2, name: "Phone", available: false },
    { id: 3, name: "Tablet", available: true }
  ];

  return (
    <div>
      <h1>Available Items</h1>

      <ul>
        {items
          .filter(i => i.available)
          .map(i => (
            <li key={i.id}>
              {i.name}
            </li>
          ))
        }
      </ul>

    </div>
  );
}

export default AvailableItems;