import React, { useState } from "react";
import SimplifiedGrid from "./components/grids/SimplifiedGrid";
import ThemedGrid from "./components/grids/ThemedGrid";
import CrudGrid from "./components/grids/CrudGrid";
import MuiGrid from "./components/grids/MuiGrid";
import { employees } from "./data/employees";
import "./styles/buttons.css";
import "./styles/grids.css";

const App = () => {
  const [active, setActive] = useState("simplified");

  return (
    <div className="app-shell">
      <div className="nav">
        <button
          className={`btn ${active === "simplified" ? "active" : ""}`}
          onClick={() => setActive("simplified")}
        >
          Simplified
        </button>
        <button
          className={`btn ${active === "themed" ? "active" : ""}`}
          onClick={() => setActive("themed")}
        >
          Themed
        </button>
        <button
          className={`btn ${active === "crud" ? "active" : ""}`}
          onClick={() => setActive("crud")}
        >
          CRUD
        </button>
        <button
          className={`btn ${active === "mui" ? "active" : ""}`}
          onClick={() => setActive("mui")}
        >
          Material UI
        </button>
      </div>

      {active === "simplified" && <SimplifiedGrid data={employees} />}
      {active === "themed" && <ThemedGrid data={employees} />}
      {active === "crud" && <CrudGrid initial={employees} />}
      {active === "mui" && <MuiGrid data={employees} />}
    </div>
  );
};

export default App;
