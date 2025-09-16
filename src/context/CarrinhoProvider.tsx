import { useState } from "react";
import type { ReactNode } from "react";
import { CarrinhoContext } from "./CarrinhoContext";
import type { Produto } from "./CarrinhoContext";

export function CarrinhoProvider({ children }: { children: ReactNode }) {
  const [carrinho, setCarrinho] = useState<Produto[]>([]);

  const adicionarProduto = (produto: Produto) => {
    setCarrinho(prev => {
      const existente = prev.find(p => p.id === produto.id);
      if (existente) {
        return prev.map(p =>
          p.id === produto.id
            ? { ...p, quantidade: p.quantidade + produto.quantidade }
            : p
        );
      }
      return [...prev, produto];
    });
  };

  const removerProduto = (id: number) => {
    setCarrinho(prev => prev.filter(p => p.id !== id));
  };

  const limparCarrinho = () => {
    setCarrinho([]);
  };

  return (
    <CarrinhoContext.Provider
      value={{ carrinho, adicionarProduto, removerProduto, limparCarrinho }}
    >
      {children}
    </CarrinhoContext.Provider>
  );
}
