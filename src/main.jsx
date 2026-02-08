import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css"; // Dark CSS applied here
import App from "./App.jsx";

// Optional: add "dark-mode" class to root for CSS targeting
const rootElement = document.getElementById("root");
rootElement.classList.add("dark-mode"); // <-- This enables dark mode globally

createRoot(rootElement).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
