import React, { useState } from 'react'

export default function Contact() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState([]);

  const handleSubmit = async () => {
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
    console.log("送信を開始します");
  };

  const handleClear = () => {
    setName("");
    setEmail("");
    setMessage("");

    setErrors([]);
  }

  return (
    <div className="form-wrapper">
      <h1>問合わせフォーム</h1>
      <dl className="form">
        <dt>お名前</dt>
        <dd>
          <input type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </dd>
        <dt>メールアドレス</dt>
        <dd>
          <input type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </dd>
        <dt>本文</dt>
        <dd>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </dd>
      </dl>
      <div className="button-wrapper">
        <button type="button" onClick={handleSubmit}>送信</button>
        <button type="button" onClick={handleClear}>クリア</button>
      </div>
    </div>
  )
}