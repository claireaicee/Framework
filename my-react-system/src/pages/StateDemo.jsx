import { useState } from "react";

export default function StateDemo() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1 className="page-title">State</h1>
      <div className="card">
        <h2>State Demo</h2>
        <hr />
        <p>Count: {count}</p>
        <div className="card-buttons">
          <button className="btn-primary" onClick={() => setCount(count + 1)}>
            Increment
          </button>
          <button className="btn-outline" onClick={() => setCount(0)}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}