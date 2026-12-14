import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Header from "./components/Header.jsx";
import About from "./components/About.jsx";
import Footer from "./components/Footer.jsx";
import "./index.css";
import "./App.css";

function AboutPage() {
  return (
    <>
      <Header showHero={false} />

      <main className="app">
        <About />
      </main>

      <Footer />
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AboutPage />
  </StrictMode>
);