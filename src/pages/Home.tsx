import { Link } from "react-router-dom";
import "../styles/Home.css";
import Banner from "../assets/Banner.png";
import Navbar from "../pages/NavBar"; 

function Home() {
  return (
    <>
      <Navbar /> 

      <div className="home-container">
        <div className="conteudo-inferior">
          <h1>Postura começa antes <br /> de <br /> vestir a camisa.</h1>
          <p>Vista o que te representa.</p>
          <Link to="/produtos">
            <button className="botao-produtos">Produtos</button>
          </Link>
        </div>

        <div className="banner-container">
          <img src={Banner} alt="Banner-Home2" className="banner-image" />
        </div>
      </div>
      <footer className="rodape">
      <p>
         ⚠️ Este site é um projeto educativo. Nenhum conteúdo aqui é utilizado para fins financeiros.
      </p>
      </footer>
    </>
  );
}

export default Home;
