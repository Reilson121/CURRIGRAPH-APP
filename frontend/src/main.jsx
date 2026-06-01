import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import "./styles/globals.css";

import { AuthProvider } from "./contexts/AuthContext";
import { GraphProvider } from "./contexts/GraphContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <GraphProvider>
        <App />
      </GraphProvider>
    </AuthProvider>
  </React.StrictMode>
);