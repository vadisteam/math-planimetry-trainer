import { createContext, useContext } from "react";
import { useProgress } from "../hooks/useProgress.js";

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const value = useProgress();
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgressContext() {
  const context = useContext(ProgressContext);
  if (!context) throw new Error("useProgressContext должен использоваться внутри ProgressProvider");
  return context;
}
