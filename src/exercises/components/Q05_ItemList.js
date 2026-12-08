function Q05_ItemList() {
  const items = ["Apple", "Banana", "Mango", "Orange", "Pineapple"];
  return (
    <ul className="plain-list">
      {items.map((item, index) => (
        <li key={index}>
          {index + 1}. {item}
        </li>
      ))}
    </ul>
  );
}

export default Q05_ItemList;