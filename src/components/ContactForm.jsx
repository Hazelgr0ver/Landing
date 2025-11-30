import React, { useState } from 'react';
import axios from 'axios'; 

// 2. ⚠️ ОПАСНО: Ваши секреты прямо в коде!
// (Напоминание: Это не безопасно и должно быть исправлено в продакшене!)
const TOKEN = '7918456968:AAEPbWWvqRg6iHiYbIc9vh_mE9CvN6BAGJc';
const CHAT_ID = '-5023330486';

// 3. Используем прокси Vite для обхода CORS (работает только локально!)
const URL_API = `/telegram-api/bot${TOKEN}/sendMessage`; 

const ContactForm = () => {
  // Добавляем статус для управления видимостью сообщения и кнопкой
  const [formData, setFormData] = useState({ name: '', phone: '', email: '' }); 
  const [status, setStatus] = useState('idle'); // 'idle', 'loading', 'success', 'error'

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (status === 'loading') return;
    setStatus('loading');

    // Формируем сообщение из данных состояния React
    const message = `
<b>🔔 Заявка с сайта</b>
Имя: ${formData.name}
Телефон: ${formData.phone || 'Не указан'}
Email: ${formData.email}
    `.trim();

    try {
        // 4. Отправка запроса с помощью Axios
        await axios.post(URL_API, {
            chat_id: CHAT_ID,
            parse_mode: 'HTML',
            text: message 
        });

        // Успех
        setStatus('success');
        setFormData({ name: '', phone: '', email: '' }); // Очистить форму

        // Скрыть сообщение об успехе через 4 секунды
        setTimeout(() => setStatus('idle'), 4000); 

    } catch (err) {
        // Ошибка (например, если Vite-прокси не настроен или токен неверный)
        console.error("Ошибка при отправке в Telegram:", err.response ? err.response.data : err.message);
        setStatus('error');
        
        // Скрыть сообщение об ошибке через 6 секунд
        setTimeout(() => setStatus('idle'), 6000);

    }
  };

  return (
    <section id="contact-section" className="contact-section">
      {/* Темный фон */}
      <div className="cf__bg" />

      {/* ЛЕВЫЙ БЛОК: ВОССТАНОВЛЕН */}
      <div className="cf__left">
        <div className="cf__slogan-line cf__slogan-line--1">Перестань стесняться</div>
        <div className="cf__slogan-line cf__slogan-line--2">и развивай свое творчество с</div>
        
        {/* Голубой овал с названием компании */}
        <div className="cf__company-oval">
          <span>Название Компании</span>
        </div>
        
        {/* Блок контактов */}
        <div className="cf__contact-info-block">
          <p className="cf__contact-info-title">По вопросам свяжитесь с нами:</p>
          <img className="cf__contact-icon cf__icon-1" src="/assets/contact-icon-1.webp" alt="Phone" />
          <img className="cf__contact-icon cf__icon-2" src="/assets/contact-icon-2.webp" alt="Mail" />
          <img className="cf__contact-icon cf__icon-3" src="/assets/contact-icon-3.webp" alt="Telegram" />
        </div>
      </div>
      {/* КОНЕЦ ЛЕВОГО БЛОКА */}


      {/* Правый блок - Форма */}
      <div className="cf__right">
        <form id="cf__form" className="cf__form" onSubmit={handleSubmit}>
          {/* Поля формы с formData и handleChange */}
          <div className="cf__input-container cf__input-container--name">
            <input type="text" name="name" id="name" placeholder="Ваше имя" value={formData.name} onChange={handleChange} className="cf__input-field" required disabled={status === 'loading'} />
          </div>
          <div className="cf__input-container cf__input-container--phone">
            <input type="tel" name="phone" id="phone" placeholder="Ваш номер телефона" value={formData.phone} onChange={handleChange} className="cf__input-field" disabled={status === 'loading'} />
          </div>
          <div className="cf__input-container cf__input-container--email">
            <input type="email" name="email" id="email" placeholder="Email" value={formData.email} onChange={handleChange} className="cf__input-field" required disabled={status === 'loading'} />
          </div>
          
          <div className="cf__consent-container">
            <div className="cf__checkbox"></div>
            <div className="cf__consent-text">
              Я согласен/на с <a href="#" className="cf__consent-link">политикой конфиденциальности</a> и правилами обработки персональных данных
            </div>
          </div>
          
          <button type="submit" className="cf__submit-button" disabled={status === 'loading' || status === 'success'}>
            {status === 'loading' ? 'Отправка...' : 'Начать сейчас'}
          </button>

          {/* Сообщения о статусе */}
          {status === 'success' && (
            <div className="succes disp" style={{color: 'green', textAlign: 'center', marginTop: '15px'}}>
              Сообщение доставлено!
            </div>
          )}
          {status === 'error' && (
            <div className="error-message disp" style={{color: 'red', textAlign: 'center', marginTop: '15px'}}>
              Ошибка отправки. Проверьте консоль.
            </div>
          )}
        </form>
      </div>
    </section>
  );
};

export default ContactForm;