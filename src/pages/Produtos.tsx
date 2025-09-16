import "../styles/Produtos.css";
import { roupas } from "../hooks/roupas";
import { Link, useLocation } from "react-router-dom";
import Navbar from "../pages/NavBar";
import { useState, useEffect } from "react";

interface Produto {
  id: number;
  nome: string;
  descricao: string;
  preco: string;
  imagem: string;
  categoria: "camisa" | "bermuda";
}

const produtos: Produto[] = [
  { id: 1, nome: "Camiseta UrbanVibe", descricao: "Camiseta Gola Redonda", preco: "R$ 49,90", imagem: roupas.camisa1, categoria: "camisa" },
  { id: 2, nome: "Camiseta Essenza", descricao: "Camiseta básica de algodão", preco: "R$ 49,90", imagem: roupas.camisa2, categoria: "camisa" },
  { id: 3, nome: "Camiseta Vértice", descricao: "Camiseta Gola Redonda clássica", preco: "R$ 49,90", imagem: roupas.camisa3, categoria: "camisa" },
  { id: 4, nome: "Camiseta Nômade Wear", descricao: "Camiseta Gola Redonda", preco: "R$ 89,90", imagem: roupas.camisa4, categoria: "camisa" },
  { id: 5, nome: "Camiseta Lumia", descricao: "Camiseta Gola Redonda", preco: "R$ 89,90", imagem: roupas.camisa5, categoria: "camisa" },
  { id: 6, nome: "Camiseta Raiz Urbana", descricao: "Camiseta Gola Redonda", preco: "R$ 49,90", imagem: roupas.camisa6, categoria: "camisa" },
  { id: 7, nome: "Camiseta Onyx Fit", descricao: "Casaco preto de algodão", preco: "R$ 129,90", imagem: roupas.camisa7, categoria: "camisa" },
  { id: 8, nome: "Camiseta Brave Clothing", descricao: "Camiseta Gola Redonda", preco: "R$ 49,90", imagem: roupas.camisa8, categoria: "camisa" },
  { id: 9, nome: "Camiseta Alto Astral", descricao: "Camiseta Gola Redonda", preco: "R$ 49,90", imagem: roupas.camisa9, categoria: "camisa" },
  { id: 10, nome: "Kit Combo Style", descricao: "Kit com 3 camisas polo de algodão", preco: "R$ 149,90", imagem: roupas.kitCamisaPolo, categoria: "camisa" },
  { id: 11, nome: "Kit Pacote Premium", descricao: "Kit com 3 camisas coloridas de algodão", preco: "R$ 199,90", imagem: roupas.kitCamisas, categoria: "camisa" },
  { id: 12, nome: "Kit Dupla Fashion", descricao: "Kit com 3 camisas básicas de algodão", preco: "R$ 159,90", imagem: roupas.kitCamisas2, categoria: "camisa" },
  { id: 13, nome: "Bermuda Essenza", descricao: "Bermuda de algodão leve", preco: "R$ 89,90", imagem: roupas.bermuda1, categoria: "bermuda" },
  { id: 14, nome: "Bermuda Fashion", descricao: "Bermuda moderna confortável", preco: "R$ 89,90", imagem: roupas.bermuda2, categoria: "bermuda" },
  { id: 15, nome: "Bermuda Style", descricao: "Bermuda casual", preco: "R$ 89,90", imagem: roupas.bermuda3, categoria: "bermuda" },
  { id: 16, nome: "Bermuda Lumia", descricao: "Bermuda estilosa em tecido resistente", preco: "R$ 89,90", imagem: roupas.bermuda4, categoria: "bermuda" },
  { id: 17, nome: "Bermuda UrbanVibe", descricao: "Bermuda urbana", preco: "R$ 89,90", imagem: roupas.bermuda5, categoria: "bermuda" },
  { id: 18, nome: "Bermuda Vértice", descricao: "Bermuda básica", preco: "R$ 89,90", imagem: roupas.bermuda6, categoria: "bermuda" },
];

function Produtos() {
  const [filtro, setFiltro] = useState<"todos" | "camisa" | "bermuda">("todos");
  const location = useLocation();
  const [mostrarFiltro, setMostrarFiltro] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setMostrarFiltro(params.get("search") === "true");
  }, [location.search]);

  const produtosFiltrados =
    filtro === "todos"
      ? produtos.filter(p => p.categoria === "camisa")
      : produtos.filter(p => p.categoria === filtro);

  return (
    <>
      <Navbar />

      {mostrarFiltro && (
        <div className="filtro-produtos">
          <button onClick={() => setFiltro("todos")}>Todos</button>
          <button onClick={() => setFiltro("camisa")}>Camisas</button>
          <button onClick={() => setFiltro("bermuda")}>Bermudas</button>
        </div>
      )}

      <div className="produtos-lista">
        {produtosFiltrados.map((produto) => (
          <div key={produto.id} className="produto-card">
            <Link to={`/produto/${produto.id}`}>
              <img src={produto.imagem} alt={produto.nome} />
            </Link>
            <h3>{produto.nome}</h3>
            <p>{produto.descricao}</p>
            <span>{produto.preco}</span>
          </div>
        ))}
      </div>

      {filtro === "todos" && (
         
        <div className="secao-bermudas">
        
          <div className="produtos-lista">
            {produtos.filter(p => p.categoria === "bermuda").map((produto) => (
              <div key={produto.id} className="produto-card">
                <Link to={`/produto/${produto.id}`}>
                  <img src={produto.imagem} alt={produto.nome} />
                </Link>
                <h3>{produto.nome}</h3>
                <p>{produto.descricao}</p>
                <span>{produto.preco}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

export default Produtos;
