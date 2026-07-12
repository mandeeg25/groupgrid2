import React from "react";
import { createRoot } from "react-dom/client";
import GroupGridApp from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <GroupGridApp />
  </React.StrictMode>
);
