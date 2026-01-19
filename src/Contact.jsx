import React, { useState } from 'react'
import './Contact.css'

export default function Contact() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState([]);

  const handleSubmit = async (e) => {
    e.preventdefault;

    setErrors([]); 
    const newErrors = [];
    
    if (!name) {
      newErrors.push("お名前を入力してください");
    } else if (name.length > 30) {
      newErrors.push("お名前は30文字以内で入力してください");
    }
    if (newErrors.length > 0) {
      setErrors(newErrors);
      return;
    }
    
    if(!message.length < 50) {
      newErrors.push("50文字以内で入力してください");
    } else {
      setErrors(newErrors);
      return;
    }
    alert('送信しました')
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
          <label>お名前</label>
          <input type="text"
            value={name} onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-item">
          <label>メールアドレス</label>
          <input type="email"
            value={email} onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-item">
          <label>本文</label>
          <textarea
            value={message} onChange={(e) => setMessage(e.target.value)}
          />
        </div>

        <div className="button-wrapper">
          <button type="submit" className="button-submit">送信</button>
          <button type="button" className="button-clear" onClick={handleClear}>クリア</button>
        </div>
      </form>
    </div>
  )
}