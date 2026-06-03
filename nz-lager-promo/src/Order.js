import React, { useState } from 'react';

function Order() {
  const [formData, setFormData] = useState({ name: '', age: '', quantity: 1 });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.age < 18) {
      setError('Заказ доступен только для лиц старше 18 лет.');
      return;
    }
    setError('');
    localStorage.setItem('lastOrder', JSON.stringify(formData));
    alert(`Спасибо, ${formData.name}! Ваш предзаказ на ${formData.quantity} шт. успешно оформлен.`);
    setFormData({ name: '', age: '', quantity: 1 });
  };

  return (
    <div className="page fade-in">
      <h2>Оформить предзаказ</h2>
      {error && <div className="error-msg">{error}</div>}
      <form onSubmit={handleSubmit} className="custom-form">
        <label>Имя: <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} /></label>
        <label>Возраст: <input type="number" min="1" required value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} /></label>
        <label>Количество: <input type="number" min="1" max="100" required value={formData.quantity} onChange={e => setFormData({...formData, quantity: e.target.value})} /></label>
        <button type="submit" className="btn">Заказать</button>
      </form>
    </div>
  );
}

export default Order;