import React, { useState } from 'react';

function Contact() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submittedData, setSubmittedData] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.length < 10) {
      setError('Сообщение должно содержать не менее 10 символов.');
      return;
    }
    setError('');
    setSubmittedData({ email, message });
    setEmail('');
    setMessage('');
  };

  return (
    <div className="page fade-in">
      <h2>Связаться с нами</h2>
      {error && <div className="error-msg">{error}</div>}
      <form onSubmit={handleSubmit} className="custom-form">
        <label>Email: <input type="email" required value={email} onChange={e => setEmail(e.target.value)} /></label>
        <label>Сообщение: <textarea required value={message} onChange={e => setMessage(e.target.value)} /></label>
        <button type="submit" className="btn">Отправить</button>
      </form>
      {submittedData && (
        <div className="success-data">
          <h3>Сообщение отправлено!</h3>
          <p><strong>От кого:</strong> {submittedData.email}</p>
          <p><strong>Текст:</strong> {submittedData.message}</p>
        </div>
      )}
    </div>
  );
}

export default Contact;