
import Cadastro from "./pages/Cadastro";
import Home from "./pages/Home";
import ProdutosPage from "./pages/Produtos";
import CarrinhoPage from "./pages/carrinho";
import QuemSomos from "./pages/QuemSomos";
import ProdutoDetalhe from "./pages/ProdutosDetalhes"; // novo import
import { CarrinhoProvider } from "./context/CarrinhoProvider"; // ajuste o caminho se necessário
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";




function App() {
  return (
    <CarrinhoProvider>
      <BrowserRouter>
        <Routes>
           <Route path="/" element={<Navigate to="/Home" replace />} />
          <Route path="/Cadastro" element={<Cadastro />} />
          <Route path="/Home" element={<Home />} />
          <Route path="/Produtos" element={<ProdutosPage />} />
          <Route path="/Carrinho" element={<CarrinhoPage />} />
          <Route path="/QuemSomos" element={<QuemSomos />} />
          <Route path="/produto/:id" element={<ProdutoDetalhe />} /> {/* nova rota */}
        </Routes>
      </BrowserRouter>
    </CarrinhoProvider>
  );
}

export default App;
