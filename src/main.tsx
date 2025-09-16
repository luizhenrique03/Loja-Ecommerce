import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { CarrinhoProvider } from "./context/CarrinhoProvider"; // importa o provider

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <CarrinhoProvider>
      <App />
    </CarrinhoProvider>
  </React.StrictMode>
);
