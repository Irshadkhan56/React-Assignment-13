import { useEffect, useRef, useState } from "react";
import UserCard from "./components/UserCard";

export default function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const inputRef = useRef(null);
  const topRef = useRef(null);

  // Fetch API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch users");
        setLoading(false);
      });
  }, []);

  // Auto focus input
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  // Filter users
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div ref={topRef} className="container">
      <h1>User Directory</h1>

      <input
        ref={inputRef}
        type="text"
        placeholder="Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="buttons">
        <button onClick={() => inputRef.current.focus()}>
          Focus Input
        </button>

        <button onClick={() => topRef.current.scrollIntoView()}>
          Scroll to Top
        </button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {!loading &&
        !error &&
        filteredUsers.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
    </div>
  );
}