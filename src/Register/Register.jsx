import React, { useState } from "react";
import axios from "axios";
import styles from "./Register.module.css";

const API_USERS = "https://691a00469ccba073ee949326.mockapi.io/Users";

export default function Register({ onRegister }) {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [avatar, setAvatar] = useState("");

  const handleRegister = async () => {
    try {
      await axios.post(API_USERS, { name, password, avatar });
      alert("Регистрация успешна");
      onRegister();
    } catch (err) {
      console.error(err);
      alert("Ошибка регистрации");
    }
  };

  return (
    <div className={styles.registerContainer}>
      <h2>Регистрация</h2>
      <input placeholder="Ник" value={name} onChange={e => setName(e.target.value)} />
      <input
        placeholder="Пароль"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <input placeholder="URL аватара" value={avatar} onChange={e => setAvatar(e.target.value)} />
      <button onClick={handleRegister}>Зарегистрироваться</button>
    </div>
  );
}
