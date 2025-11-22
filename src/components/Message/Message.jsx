import React, { useState } from "react";
import styles from "./Message.module.css";

function Message({ message, currentUser, onUpdate, onDelete }) {
  const isMine = message.senderId === currentUser.id;
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(message.text);
  const [editImage, setEditImage] = useState(message.image);

  const handleSave = () => {
    onUpdate(message.id, editText, editImage);
    setIsEditing(false);
  };

  return (
    <div className={`${styles.message} ${isMine ? styles.mine : styles.other}`}>
      {isEditing ? (
        <div className={styles.editPanel}>
          <input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            placeholder="Edit text"
          />
          <input
            value={editImage}
            onChange={(e) => setEditImage(e.target.value)}
            placeholder="Edit image URL"
          />
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </div>
      ) : (
        <>
          {message.text && <div>{message.text}</div>}
          {message.image && <img src={message.image} alt="img" className={styles.image} />}
          {isMine && (
            <div className={styles.actions}>
              <button onClick={() => setIsEditing(true)}>Edit</button>
              <button onClick={() => onDelete(message.id)}>Delete</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Message;
