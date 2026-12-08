import { memo, useRef, useState } from "react";

const ItemList = memo(function ItemList({ items }) {
  const renders = useRef(0);
  renders.current += 1;
  return (
    <div>
      <ul className="plain-list">
        {items.map((i) => <li key={i}>{i}</li>)}
      </ul>
      <p>List rendered <strong>{renders.current}</strong> time(s)</p>
    </div>
  );
});

const items = ["Pen", "Book", "Bag"];

function Q22_CounterList() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <button className="btn" onClick={() => setCount(count + 1)}>Counter: {count}</button>
      <ItemList items={items} />
    </div>
  );
}

export default Q22_CounterList;