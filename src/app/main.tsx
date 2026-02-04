import React from "react";
import { createRoot } from "react-dom/client";
import Quiz from "./Quiz";
import "./styles/global.css";

const root = createRoot(document.getElementById("root")!);
root.render(
  <React.StrictMode>
    <Quiz />
  </React.StrictMode>,
);
