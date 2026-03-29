import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App";
import { testSupabase } from "./testConnection";
import "./index.css";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Root element #root was not found.");
}

const appRoot = root;

async function bootstrap() {
  await testSupabase();

  createRoot(appRoot).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

void bootstrap();
