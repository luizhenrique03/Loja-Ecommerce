import { useState } from "react";
import { useParams } from "react-router-dom";
import { roupas } from "../hooks/roupas";
import Navbar from "../pages/NavBar";
import { useCarrinho } from "../hooks/useCarrinho";
import "../styles/ProdutoDetalhe.css";

// Lista de produtos
const produtos = [
  { id: 1, nome: "Camiseta UrbanVibe", preco: 49.9, imagem: roupas.camisa1 },
  { id: 2, nome: "Camiseta Essenza", preco: 49.9, imagem: roupas.camisa2 },
  { id: 3, nome: "Camiseta Vértice", preco: 49.9, imagem: roupas.camisa3 },
  { id: 4, nome: "Camiseta Nômade Wear", preco: 89.9, imagem: roupas.camisa4 },
  { id: 5, nome: "Camiseta Lumia", preco: 89.9, imagem: roupas.camisa5 },
  { id: 6, nome: "Camiseta Raiz Urbana", preco: 49.9, imagem: roupas.camisa6 },
  { id: 7, nome: "Camiseta Onyx Fit", preco: 129.9, imagem: roupas.camisa7 },
  { id: 8, nome: "Camiseta Brave Clothing", preco: 49.9, imagem: roupas.camisa8 },
  { id: 9, nome: "Camiseta Alto Astral", preco: 49.9, imagem: roupas.camisa9 },
  { id: 10, nome: "Kit Combo Style", preco: 149.9, imagem: roupas.kitCamisaPolo },
  { id: 11, nome: "Kit Pacote Premium", preco: 199.9, imagem: roupas.kitCamisas },
  { id: 12, nome: "Kit Dupla Fashion", preco: 159.9, imagem: roupas.kitCamisas2 },
  { id: 13, nome: "bermuda Essenza", preco: "R$ 89,90", imagem: roupas.bermuda1 },
  { id: 14, nome: "bermuda Fashion", preco: "R$ 89,90", imagem: roupas.bermuda2 },
  { id: 15, nome: "bermuda Style", preco: "R$ 89,90", imagem: roupas.bermuda3 },
  { id: 16, nome: "bermuda Lumia", preco: "R$ 89,90", imagem: roupas.bermuda4 },
  { id: 17, nome: "bermuda UrbanVibe", preco: "R$ 89,90", imagem: roupas.bermuda5 },
  { id: 18, nome: "bermuda Vértice", preco: "R$ 89,90", imagem: roupas.bermuda6 },
];

export default function ProdutoDetalhe() {
  const { id } = useParams();
  const produto = produtos.find(p => p.id === Number(id));

  const [cor, setCor] = useState("Preto");
  const [tamanho, setTamanho] = useState("M");
  const [quantidade, setQuantidade] = useState(1);
  const { adicionarProduto } = useCarrinho();

  if (!produto)
    return <p style={{ color: "white", textAlign: "center" }}>Produto não encontrado.</p>;

  // ✅ Converte o preço para número, mesmo que venha como string
  const precoNumerico =
    typeof produto.preco === "string"
      ? Number(produto.preco.replace("R$", "").replace(",", ".").trim())
      : produto.preco;

  const adicionarAoCarrinho = () => {
    adicionarProduto({
      id: produto.id,
      nome: `${produto.nome} - ${cor} - ${tamanho}`,
      preco: precoNumerico,
      quantidade,
      imagem: produto.imagem,
    });
  };

  return (
    <>
      <Navbar />
      <div className="produto-detalhe-container">
        <img src={produto.imagem} alt={produto.nome} className="produto-imagem" />
        <div className="produto-info">
          <h2>{produto.nome}</h2>
          <p className="preco">R$ {precoNumerico.toFixed(2)}</p>

          <label>Cor:</label>
          <select value={cor} onChange={(e) => setCor(e.target.value)}>
            <option>Preto</option>
            <option>Branco</option>
            <option>Azul</option>
            <option>Roxa</option>
          </select>

          <label>Tamanho:</label>
          <select value={tamanho} onChange={(e) => setTamanho(e.target.value)}>
            <option>P</option>
            <option>M</option>
            <option>G</option>
            <option>GG</option>
          </select>

          <label>Quantidade:</label>
          <input
            type="number"
            min="1"
            value={quantidade}
            onChange={(e) => setQuantidade(Number(e.target.value))}
          />

          <button onClick={adicionarAoCarrinho}>Adicionar ao Carrinho</button>
        </div>
      </div>
    </>
  );
}
