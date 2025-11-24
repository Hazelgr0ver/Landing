import React, { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', telegram: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, phone, email, telegram, message } = formData;
    const contactInfo = `Контакты: Телефон: ${phone || 'не указан'}, Email: ${email || 'не указан'}, Telegram: ${telegram || 'не указан'}`;
    const text = `Новая заявка:\nИмя: ${name}\n${contactInfo}\nСообщение: ${message}`;

    const botToken = import.meta.env.VITE_BOT_TOKEN; // Тут напишем нужные тоекены
    const chatId = import.meta.env.VITE_CHAT_ID;
    const url = `https://api.telegram.org/bot${botToken}/sendMessage?chat_id=${chatId}&text=${encodeURIComponent(text)}`;

    try {
      const response = await fetch(url);
      if (response.ok) {
        alert('Заявка отправлена!');
        setFormData({ name: '', phone: '', email: '', telegram: '', message: '' });
      } else {
        alert('Ошибка отправки.');
      }
    } catch (error) {
      console.error('Ошибка:', error);
      alert('Произошла ошибка.');
    }
  };

  return (
    <section className="contact-form">
      <h2>Обратная связь (H2)</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Имя" value={formData.name} onChange={handleChange} required />
        <input type="tel" name="phone" placeholder="Телефон" value={formData.phone} onChange={handleChange} />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
        <input type="text" name="telegram" placeholder="Telegram (@username)" value={formData.telegram} onChange={handleChange} />
        <textarea name="message" placeholder="Сообщение" value={formData.message} onChange={handleChange} required />
        <button type="submit">Отправить</button>
      </form>
    </section>
  );
};

export default ContactForm;