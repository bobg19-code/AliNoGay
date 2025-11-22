import React, { useState } from "react";
import styles from "./MessageInput.module.css";

const MessageInput = ({ onSend }) => {
  const [text, setText] = useState("");
  const [image, setImage] = useState("");

  const handleSend = () => {
    if (!text && !image) return;
    onSend({ text, image, senderName: "User", avatar: "https://i.pravatar.cc/40" });
    setText("");
    setImage("");
  };

  return (
    <div className={styles.inputContainer}>
      <input
        className={styles.input}
        type="text"
        placeholder="Введите сообщение"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <input
        className={styles.input}
        type="text"
        placeholder="Ссылка на картинку"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />
      <button className={styles.button} onClick={handleSend}>
        Отправить
      </button>
    </div>
  );
};

export default MessageInput;
