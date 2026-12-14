import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { ProgressProvider } from "./context/ProgressContext.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import { BrowserRouter } from "react-router-dom";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode><ErrorBoundary><ThemeProvider><ProgressProvider><BrowserRouter basename="/math-planimetry-trainer"><App /></BrowserRouter></ProgressProvider></ThemeProvider></ErrorBoundary></StrictMode>
);
