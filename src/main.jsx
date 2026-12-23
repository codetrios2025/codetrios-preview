import { createRoot, hydrateRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';  
import "./index.css";  
import App from './App.jsx'
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";

const root = document.getElementById("root");
const app = (
  <HelmetProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </HelmetProvider>
)

const normalizePath = (path) =>
  path.length > 1 ? path.replace(/\/+$/, "") : path;

if (
  root.dataset.prerenderedPath !== "*" &&
  normalizePath(root.dataset.prerenderedPath || "") ===
    normalizePath(window.location.pathname)
) {
  hydrateRoot(root, app);
} else {
  root.replaceChildren();
  createRoot(root).render(app);
}
