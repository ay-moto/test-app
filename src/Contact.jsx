import React, { useState } from 'react'
import './Contact.css'

export default function Contact() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!name) {
      newErrors.name = "名前は必須です";
    } else if (name.length > 30) {
      newErrors.name = "名前は30文字以内で入力してください"
    }
    if (!email) {
      newErrors.email = "メールアドレスは必須です";
    }
    if (message.length === 0) {
      newErrors.message = "本文は必須です"
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // 送信処理
    setErrors({});
    setIsSubmitting(true);

    try {
      alert('送信しました');
      handleClear();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClear = () => {
    setName("");
    setEmail("");
    setMessage("");

    setErrors([]);
  }

  return (
    <div className="form-wrapper">
      <h1>お問い合わせフォーム</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-item">
          <label htmlFor="name-field">お名前</label>
          <div className="input-field">
            <input
              id="name-field"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isSubmitting}
            />
            {errors.name && <p className="error-message">{errors.name}</p>}
          </div>
        </div>

        <div className="form-item">
          <label htmlFor="email-field">メールアドレス</label>
          <div className="input-field">
            <input
              id="email-field"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSubmitting}
            />
            {errors.email && <p className="error-message">{errors.email}</p>}
          </div>
        </div>

        <div className="form-item">
          <label htmlFor="message-field">本文</label>
          <div className="input-field">
            <textarea
              id="message-field"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={isSubmitting}
            />
            {errors.message && <p className="error-message">{errors.message}</p>}
          </div>

        </div>

        <div className="button-wrapper">
          <button type="submit" className="button-submit" disabled={isSubmitting}>
            送信
          </button>
          <button type="button" className="button-clear" onClick={handleClear} disabled={isSubmitting}>
            クリア
          </button>
        </div>
      </form>
    </div>
  )
}