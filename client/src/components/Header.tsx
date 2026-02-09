import React from 'react';
import './Header.css';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="logo">
        M. Mukhriddin
      </div>
      
      <nav className="nav">
        <ul>
          {/* Ссылки ведут к id секций */}
          <li><a href="#about">О себе</a></li>
          <li><a href="#skills">Навыки</a></li>
          <li><a href="#projects">Проекты</a></li>
          <li><a href="#experience">Опыт</a></li>
        </ul>
      </nav>

      <a href="#contact" className="contact-btn">Связаться</a>
    </header>
  );
};

export default Header;