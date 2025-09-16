import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

// Tipo do produto
type Produto = {
  id: number;
  nome: string;
};

// Lista de produtos (exemplo)
const produtos: Produto[] = [
  { id: 1, nome: "Camiseta UrbanVibe" },
  { id: 2, nome: "Camiseta Essenza" },
  { id: 3, nome: "Camiseta Vértice" },
  { id: 4, nome: "Camiseta Nômade Wear" },
  { id: 5, nome: "Camiseta Lumia" },
  { id: 6, nome: "Camiseta Raiz Urbana" },
  { id: 7, nome: "Camiseta Onyx Fit" },
  { id: 8, nome: "Camiseta Brave Clothing" },
  { id: 9, nome: "Camiseta Alto Astral" },
  { id: 10, nome: "Kit Combo Style" },
  { id: 11, nome: "Kit Pacote Premium" },
  { id: 12, nome: "Kit Dupla Fashion" },
  { id: 13, nome: "bermuda Essenza" },
  { id: 14, nome: "bermuda Fashion" },
  { id: 15, nome: "bermuda Style" },
  { id: 16, nome: "bermuda Lumia" },
  { id: 17, nome: "bermuda UrbanVibe" },
  { id: 18, nome: "bermuda Vértice" }
];

export default function Navbar() {
  const navigate = useNavigate();

  const [showSearch, setShowSearch] = useState(false);
  const [search, setSearch] = useState("");
  const [resultados, setResultados] = useState<Produto[]>([]);

  // Dark/Light Mode persistente
  const [modoClaro, setModoClaro] = useState<boolean>(() => {
    const saved = localStorage.getItem("modoClaro");
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem("modoClaro", JSON.stringify(modoClaro));
    if (modoClaro) {
      document.body.classList.add("lightmode");
    } else {
      document.body.classList.remove("lightmode");
    }
  }, [modoClaro]);

  // Filtra produtos conforme busca
  useEffect(() => {
    const termo = search.toLowerCase();
    const filtrados = produtos.filter(produto =>
      produto.nome.toLowerCase().includes(termo)
    );
    setResultados(filtrados);
  }, [search]);

  return (
    <nav className={`navbar ${showSearch ? "expand-search" : ""}`}>
      {!showSearch ? (
        <>
          <div className="links">
            <Link to="/Home">Home</Link>
            <Link to="/produtos">Produtos</Link>
            <Link to="/QuemSomos">Quem-somos?</Link>
            <a href="https://linktr.ee/uz44" target="_blank" rel="noopener noreferrer">
              Contato
            </a>
          </div>

          <div className="right-section">
            <button
              onClick={() => {
                setShowSearch(true);
                navigate("/produtos?search=true");
              }}
              className="lupa-btn"
            >
              🔍
            </button>
            <Link to="/carrinho" className="carrinho-link">
              <i className="bx bx-cart cart-icon"></i>
            </Link>
            <button
              onClick={() => setModoClaro((prev: boolean) => !prev)}
              className="botao-lightmode"
              title="Alternar modo claro/escuro"
            >
              {modoClaro ? "🌙" : "☀️"}
            </button>
          </div>
        </>
      ) : (
        <div className="search-full">
          <div className="search-wrapper">
            <div className="search-row">
              <input
                type="text"
                className="search-input-full"
                placeholder="Buscar produto..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                autoFocus
              />
              <button
                className="close-btn"
                onClick={() => {
                  setShowSearch(false);
                  setSearch("");
                  navigate("/produtos", { replace: true });
                }}
              >
                ✖
              </button>
            </div>

            {search && (
              <div className="resultados-busca">
                {resultados.length > 0 ? (
                  <ul>
                    {resultados.map(produto => (
                      <li
                        key={produto.id}
                        className="item-sugestao"
                        onClick={() => {
                          navigate(`/produto/${produto.id}`);
                          setShowSearch(false);
                          setSearch("");
                        }}
                      >
                        {produto.nome}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="sem-resultado">Nenhum produto encontrado.</p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
