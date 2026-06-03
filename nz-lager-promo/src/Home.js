import logo1 from './assets/logo1.png';
import logo2 from './assets/logo2.png';
import beerIcon from './assets/beer-icon.png';
import React from 'react';
import beerImg from './assets/beer.jpg'; // Убедитесь, что путь верный

function Home() {
  return (
    <div className="home-container">
      {/* Секция 1: Офер */}
      <section className="section hero">
        <h1>NZ Lager - Не катай вату</h1>
        <p>Эксклюзивная коллаборация ProBEERka и Berkana Brewery.</p>
        <img src={beerImg} alt="Наше пиво" className="hero-image" />
      </section>

      {/* Секция 2: О нас */}
      <section className="section about">
        <h2>О нас</h2>
        <p>Мы — команда энтузиастов, которые переосмысливают классическое пивоварение.</p>
      </section>

      <section className="section partners">
        <h2>Коллаборация двух брендов</h2>
        <div className="logo-container">
          <img src={logo1} alt="ProBEERka" />
          <span className="plus">+</span>
          <img src={logo2} alt="Berkana" />
        </div>
      </section>

      {/* Секция 3: Преимущества */}
      <section className="section features">
        <h2>Наши преимущества</h2>
        <div className="features-grid">
          <div className="card">
            <img src={beerIcon} alt="icon" className="feature-icon" />
            <h3>Чистый хмель</h3>
            <p>Только свежий урожай</p>
          </div>
          <div className="card">
            <img src={beerIcon} alt="icon" className="feature-icon" />
            <h3>Без консервантов</h3>
            <p>Только натуральное</p>
          </div>
          <div className="card">
            <img src={beerIcon} alt="icon" className="feature-icon" />
            <h3>Крафт</h3>
            <p>Ручная работа</p>
          </div>
        </div>
      </section>

      {/* Секция 4: Наши сорта */}
      <section className="section products">
        <h2>Наши сорта</h2>
        <p>Попробуйте уникальные вкусы нашего лагера.</p>
      </section>

      {/* Секция 5: Технология */}
      <section className="section tech">
        <h2>Как мы варим</h2>
        <p>Двойная фильтрация и холодный розлив для максимальной свежести.</p>
      </section>

      {/* Секция 6: Отзывы */}
      <section className="section reviews">
        <h2>Отзывы клиентов</h2>
        <p>"Лучшее пиво в моей жизни!" — Иван, ценитель крафта.</p>
      </section>

      {/* Секция 7: Call to Action (Призыв к действию) */}
      <section className="section cta">
        <h2>Готовы попробовать?</h2>
        <a href="/order" className="btn">Перейти к предзаказу</a>
      </section>

      <section className="section untappd-promo">
        <h2>Оценка сообщества</h2>
        <p>Мы гордимся нашим рейтингом на Untappd. Посмотрите отзывы реальных ценителей!</p>
        <a 
          href="https://untappd.com/b/berkana-brewery-ne-kataj-vatu/6674051" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn"
        >
          Открыть на Untappd
        </a>
      </section> 
      
    </div>
  );
}

export default Home;