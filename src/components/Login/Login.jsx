import React, { useState } from "react";
import axios from "axios";
import styles from "./Login.module.css";

const API_USERS = "https://691a00469ccba073ee949326.mockapi.io/Users";

export default function Login({ onLogin, onShowRegister }) {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.get(API_USERS);
      const users = res.data;
      const user = users.find(u => u.name === name && u.password === password);
      if (user) {
        onLogin(user);
      } else {
        alert("Неверный ник или пароль");
      }
    } catch (err) {
      console.error(err);
      alert("Ошибка при входе");
    }
  };

  return (
    <div className={styles.loginContainer}>
      <h2>Вход</h2>
      <input placeholder="Ник" value={name} onChange={e => setName(e.target.value)} />
      <input
        placeholder="Пароль"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Войти</button>
      <button onClick={onShowRegister}>Регистрация</button>
    </div>
  );
}
