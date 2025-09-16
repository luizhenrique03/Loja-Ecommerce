import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Cadastro.css";

const Cadastro: React.FC = () => {
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [numero, setNumero] = useState("");
  const [cpf, setCpf] = useState("");

  const handleCadastro = () => {
    if (!nome || !email || !senha || !confirmarSenha || !numero || !cpf) {
      alert("Preencha todos os campos!");
      return;
    }
    if (senha !== confirmarSenha) {
      alert("As senhas não coincidem!");
      return;
    }
    navigate("/Home");
  };

  return (
    <div className="form-box">
      <h1>Cadastro</h1>

      <input
        type="text"
        placeholder="Digite seu nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <input
        type="text"
        placeholder="Digite seu email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Digite uma senha"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
      />
      <input
        type="password"
        placeholder="Confirme sua senha"
        value={confirmarSenha}
        onChange={(e) => setConfirmarSenha(e.target.value)}
      />
      <input
        type="text"
        placeholder="Digite seu número"
        value={numero}
        onChange={(e) => setNumero(e.target.value)}
      />
      <input
        type="text"
        placeholder="Digite seu CPF"
        value={cpf}
        onChange={(e) => setCpf(e.target.value)}
      />
      <button onClick={handleCadastro}>Enviar</button>
    </div>
  );
};

export default Cadastro;
