import { useEffect, useState } from 'react';

function App() {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_LARAVEL_API_URL}/users`)
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error('Laravel API error:', err));

    fetch(`${import.meta.env.VITE_NODE_API_URL}/products`)
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error('Node API error:', err));
  }, []);

  return (
    <div style={{ padding: '24px', fontFamily: 'sans-serif' }}>
      <h1>Microservice Demo (Laravel + Node + React)</h1>

      <h2>Users (Laravel API - Port 8000)</h2>
      <ul>
        {users.map((u) => (
          <li key={u.id}>{u.name} ({u.email})</li>
        ))}
      </ul>

      <h2>Products (Node.js API - Port 3001)</h2>
      <ul>
        {products.map((p) => (
          <li key={p.id}>{p.name} - {Number(p.price).toLocaleString()} VND</li>
        ))}
      </ul>
    </div>
  );
}

export default App;