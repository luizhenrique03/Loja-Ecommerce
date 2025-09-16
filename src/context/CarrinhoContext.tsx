import { createContext } from "react";

export type Produto = {
  id: number;
  nome: string;
  preco: number;
  quantidade: number;
  imagem: string;
};

export type CarrinhoContextType = {
  carrinho: Produto[];
  adicionarProduto: (produto: Produto) => void;
  removerProduto: (id: number) => void;
  limparCarrinho: () => void;
};

export const CarrinhoContext = createContext<CarrinhoContextType | undefined>(undefined);
