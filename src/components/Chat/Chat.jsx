import React, { useState, useEffect } from "react";
import axios from "axios";
import styles from "./Chat.module.css";

const API_MESSAGES = "https://691a028c9ccba073ee9499c7.mockapi.io/messages";

export default function Chat({ currentUser, onLogout }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    const res = await axios.get(API_MESSAGES);
    setMessages(res.data);
  };

  const sendMessage = async () => {
    if (!text && !image) return;
    const newMessage = {
      senderId: currentUser.id,
      senderName: currentUser.name,
      avatar: currentUser.avatar,
      text,
      image,
      createdAt: new Date().toISOString()
    };
    await axios.post(API_MESSAGES, newMessage);
    setText("");
    setImage("");
    fetchMessages();
  };

  const deleteMessage = async (id) => {
    await axios.delete(`${API_MESSAGES}/${id}`);
    fetchMessages();
  };

  return (
    <div className={styles.chatContainer}>
      <div className={styles.header}>
        <div>{currentUser.name}</div>
        <img
          className={styles.avatar}
          src={currentUser.avatar || "https://via.placeholder.com/40"}
          alt="avatar"
          onClick={onLogout}
        />
      </div>
      <div className={styles.messages}>
        {messages.map(msg => (
          <div key={msg.id} className={styles.message}>
            <div className={styles.sender}>
              <img src={msg.avatar || "https://via.placeholder.com/30"} alt="avatar" />  
              {msg.senderName}:
            </div>
            <div>{msg.text}</div>
            {msg.image && <img className={styles.image} src={msg.image} alt="img" />} 
            {msg.senderId === currentUser.id && (
              <button className={styles.deleteBtn} onClick={() => deleteMessage(msg.id)}>X</button>
            )}
          </div>
        ))}
      </div>
      <div className={styles.inputContainer}>
        <input placeholder="Сообщение..." value={text} onChange={e => setText(e.target.value)} />
        <input placeholder="URL картинки..." value={image} onChange={e => setImage(e.target.value)} />
        <button onClick={sendMessage}>Отправить</button>
      </div>
    </div>
  );
}
