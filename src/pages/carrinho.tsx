import "../styles/Carrinho.css";
import Navbar from "../pages/NavBar";
import { useCarrinho } from "../hooks/useCarrinho";

export default function Carrinho() {
  const { carrinho, removerProduto, limparCarrinho } = useCarrinho();

  const total = carrinho.reduce(
    (acc, item) => acc + item.preco * item.quantidade,
    0
  );

  const finalizarPagamento = () => {
    const confirmar = window.confirm("Deseja finalizar o pagamento?");
    if (confirmar) {
      limparCarrinho();
      alert("Pagamento finalizado com sucesso!");
    }
  };

  return (
    <>
      <Navbar />

      <div className="cabecalho-Carrinho">
        <button onClick={() => window.history.back()} className="botao-voltar">
          <i className="bx bx-arrow-back"></i>
        </button>
      </div>

      <div className="carrinho-container">
        <h2><i className="bx bx-cart"></i> Carrinho</h2>

        {carrinho.length === 0 ? (
          <p>Seu carrinho está vazio.</p>
        ) : (
          <>
            <ul>
              {carrinho.map(item => (
                <li key={item.id} className="item-carrinho">
                  <div className="imagem-wrappe">
                    <img src={item.imagem} alt={item.nome} className="item-imagem" />
                    <div className="item-detalhes">
                      <span className="item-nome">{item.nome}</span>
                      <span className="item-quantidade">
                        {item.quantidade}x R$ {item.preco.toFixed(2)}
                      </span>
                      <span className="item-subtotal">
                        Subtotal: R$ {(item.preco * item.quantidade).toFixed(2)}
                      </span>
                    </div>
                  </div>
                  <i
                    className="bx bx-trash icone-remover"
                    onClick={() => removerProduto(item.id)}
                    title="Remover item"
                  ></i>
                </li>
              ))}
            </ul>

            <div className="total-carrinho">
              <strong>Total:</strong> R$ {total.toFixed(2)}
            </div>

            <div className="acoes-carrinho">
              <button className="botao-pagamento" onClick={finalizarPagamento}>
                Finalizar Pagamento
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
