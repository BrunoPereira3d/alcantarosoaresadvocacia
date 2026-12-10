import { createRoot } from "react-dom/client";
import ErrorBoundary from "./components/ErrorBoundary";
import Live from "./pages/Live";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <ErrorBoundary>
    <Live />
  </ErrorBoundary>,
);
