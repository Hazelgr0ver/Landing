import React from 'react';

const About = () => {
  return (
    <section className="about">
      <h2>О продукте: Ключевой запрос в описании (H2)</h2>
      <p>Краткое описание продукта или услуги.</p>
      <ul className="advantages">
        <li>
          <img src="/vite.svg" alt="Иконка 1" loading="lazy" />
          <h3>Преимущество 1 (H3)</h3>
        </li>
        <li>
          <img src="/vite.svg" alt="Иконка 2" loading="lazy" />
          <h3>Преимущество 2 (H3)</h3>
        </li>
        <li>
          <img src="/vite.svg" alt="Иконка 3" loading="lazy" />
          <h3>Преимущество 3 (H3)</h3>
        </li>
      </ul>
    </section>
  );
};

export default About;