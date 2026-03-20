import { useState } from "react";
import API from "../services/api";
import "../styles/chatbot.css";

function Chatbot() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [open, setOpen] = useState(false); // 👈 NEW

  const sendMessage = async () => {
    if (!message.trim()) return;

    const res = await API.post("/chat", { message });

    setChat([
      ...chat,
      { user: message },
      { bot: res.data.reply }
    ]);

    setMessage("");
  };

  return (
    <>
      {/* 💬 FLOATING BUTTON */}
      <div className="chat-toggle" onClick={() => setOpen(!open)}>
        💬
      </div>

      {/* 💬 CHAT WINDOW */}
      {open && (
        <div className="chat-container">
          <h5>🏦 Banking Assistant</h5>

          <div className="chat-box">
            {chat.map((msg, i) => (
              <div key={i}>
                {msg.user && <p className="user-msg">{msg.user}</p>}
                {msg.bot && <p className="bot-msg">{msg.bot}</p>}
              </div>
            ))}
          </div>

          <input
            className="form-control"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button className="btn btn-primary mt-2" onClick={sendMessage}>
            Send
          </button>
        </div>
      )}
    </>
  );
}

export default Chatbot;