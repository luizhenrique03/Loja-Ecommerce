import React from 'react';
import NavBar from '../pages/NavBar';
import "../styles/QuemSomos.css";
import Banner2 from "../assets/Banner2.png";

const QuemSomos: React.FC = () => {
  return (
    <>
      <NavBar />
      <div className="quem-somos-wrapper">
        {/* Texto */}
        <div className="quem-somos-content">
          <h1>Quem-Somos?</h1>
          <p>
            Na Vortex, entendemos que cada detalhe do que você veste <br />
            conta uma história e transmite quem você é. Nossa missão vai 
            além de oferecer roupas: buscamos criar experiências através 
            de peças que unem estilo, qualidade e autenticidade, permitindo
            que você expresse sua identidade de forma única. Trabalhamos 
            com dedicação para trazer roupas versáteis, modernas e 
            confortáveis, pensadas para acompanhar sua rotina, seja em 
            momentos casuais, profissionais ou especiais. Cada coleção é 
            desenvolvida com cuidado para unir tendência e personalidade, <br />
            para que você esteja sempre pronto(a) para viver o seu melhor estilo. 
            Acreditamos que a moda deve ser democrática e acessível, por isso 
            buscamos sempre novidades que atendam diferentes gostos e 
            estilos de vida.</p>
        </div>

        {/* Imagem */}
        <div className="banner2-container">
          <img src={Banner2} alt="Banner-Container" className="banner-image2" />
        </div>
      </div>
    </>
  );
};

export default QuemSomos;
