import React, { useCallback, useMemo, useState } from "react";
import PropTypes from "prop-types";

const ListItem = React.memo(function ListItem({ item, onDelete }) {
  console.log("ListItem render", item.id);
  return (
    <li className="list-row">
      <span>
        #{item.id}: {item.label}
      </span>
      <button className="icon-btn" onClick={() => onDelete(item.id)}>
        delete
      </button>
    </li>
  );
});

ListItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    label: PropTypes.string.isRequired,
  }).isRequired,
  onDelete: PropTypes.func.isRequired,
};

const createHeavyList = () =>
  Array.from({ length: 10000 }, (_, i) => ({
    id: i + 1,
    label: `Item ${i + 1}`,
    value: Math.random(),
  }));

export default function LaggyList() {
  const [theme, setTheme] = useState("light");
  const [items, setItems] = useState(createHeavyList);

  const sortedItems = useMemo(() => {
    return [...items].sort((a, b) => b.value - a.value);
  }, [items]);

  const handleDelete = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return (
    <section className="card">
      <h3>Exercise 2.1 & 2.2 — Memoization</h3>
      <div className="toolbar">
        <button
          onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
        >
          Toggle theme ({theme})
        </button>
        <span className="meta">
          Total: {items.length} items | Showing:{" "}
          {Math.min(25, sortedItems.length)} items
        </span>
      </div>
      <p className="meta">
        Sorting is memoized with useMemo; ListItem is wrapped in React.memo;
        delete handler is stabilized with useCallback.
      </p>
      <ul className={`list ${theme}`}>
        {sortedItems.slice(0, 25).map((item) => (
          <ListItem key={item.id} item={item} onDelete={handleDelete} />
        ))}
      </ul>
    </section>
  );
}
