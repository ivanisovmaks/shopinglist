import { useState } from "react";
import { motion } from "framer-motion";
import "./App.css";

function App() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });

  const login = () => {
    if (
      loginData.username === "Miks" &&
      loginData.password === "1234"
    ) {
      const fakeUser = { name: "Miks" };

      setUser(fakeUser);
      localStorage.setItem("user", JSON.stringify(fakeUser));
    } else {
      alert("Невірний логін або пароль");
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Food");
  const [filter, setFilter] = useState("All");

  const addItem = () => {
    if (!name.trim()) return;

    setItems([
      ...items,
      {
        id: Date.now(),
        name,
        category,
      },
    ]);

    setName("");
  };

  const deleteItem = (id) => {
    setItems(items.filter((i) => i.id !== id));
  };

  const filteredItems =
    filter === "All"
      ? items
      : items.filter((i) => i.category === filter);

  // LOGIN SCREEN
  if (!user) {
    return (
      <div className="auth_bg">
        <motion.div
          className="auth_card"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1>Login</h1>

          <input
            placeholder="Username"
            value={loginData.username}
            onChange={(e) =>
              setLoginData({ ...loginData, username: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={loginData.password}
            onChange={(e) =>
              setLoginData({ ...loginData, password: e.target.value })
            }
          />

          <button className="btn primary" onClick={login}>
            Sign In
          </button>
        </motion.div>
      </div>
    );
  }

  // MAIN APP
  return (
    <div className="app_bg">
      {/* HEADER */}
      <header className="header">
        <h2>🛒 Shopping List</h2>

        <div className="user_box">
          <span>👤 {user.name}</span>
          <button className="btn danger" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      {/* INPUT */}
      <motion.div
        className="card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <input
          placeholder="Product name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Food</option>
          <option>Electronics</option>
          <option>Other</option>
        </select>

        <button className="btn primary" onClick={addItem}>
          Add
        </button>
      </motion.div>

      {/* FILTER */}
      <div className="filters">
        {["All", "Food", "Electronics", "Other"].map((f) => (
          <button
            key={f}
            className={`btn ${filter === f ? "active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* TABLE */}
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredItems.map((item) => (
            <motion.tr
              key={item.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <td>{item.name}</td>
              <td>{item.category}</td>
              <td>
                <button
                  className="btn danger small"
                  onClick={() => deleteItem(item.id)}
                >
                  Delete
                </button>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;