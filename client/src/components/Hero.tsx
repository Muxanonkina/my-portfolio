import React from 'react';
import './Hero.css';
import portfolioImg from'../assets/portfolio_img.jpg'; // Замените на путь к вашему изображению
const Hero: React.FC = () => {
  return (
    <section className="hero-container" id="hero">
      <div className="hero-content">
        
        {/* Левая часть: Текст */}
        <div className="hero-text">
          <h1>Makhamadalieb<br />Mukhriddin</h1>
          <p className="hero-description">
            Fullstack Developer (React & Node.js). 
            Создаю современные веб-приложения, анализирую сложные задачи 
            и превращаю их в чистый, работающий код.
          </p>
          
          <a href="#projects" className="cta-button">
            Let's get started &gt;
          </a>

          <div className="worked-with">
            <span>Worked with</span>
            <div className="logos">
              {/* Заглушки для логотипов (потом заменим на картинки) */}
              <div className="logo-placeholder">ClickUp</div>
              <div className="logo-placeholder">Dropbox</div>
              <div className="logo-placeholder">PayChex</div>
              <div className="logo-placeholder">Elastic</div>
            </div>
          </div>
        </div>

        {/* Правая часть: Фото */}
        <div className="hero-image-wrapper">
          {/* ЗАМЕНИТЕ src НА ПУТЬ К ВАШЕМУ ФОТО */}
          <img 
            src={portfolioImg} 
            alt="Mukhriddin" 
            className="hero-img" 
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;
