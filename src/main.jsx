import React, { startTransition } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

const rootEl = document.getElementById("root");
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

if (rootEl.hasChildNodes() && rootEl.innerHTML.trim() !== "<!--app-html-->") {
  startTransition(() => {
    hydrateRoot(rootEl, app);
  });
} else {
  createRoot(rootEl).render(app);
}
