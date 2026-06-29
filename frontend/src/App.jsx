import { useState } from "react";
import axios from "axios";
import { Send, HeartPulse } from "lucide-react";
import { motion } from "framer-motion";

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = {
      role: "user",
      text: message,
    };

    setChat((prev) => [...prev, userMessage]);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/chat",
        {
          message,
        }
      );

      const botMessage = {
        role: "bot",
        text: response.data.response,
      };

      setChat((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error(error);
    }

    setMessage("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f7fb",
        display: "flex",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "900px",
          background: "white",
          borderRadius: "20px",
          padding: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "20px",
          }}
        >
          <HeartPulse size={40} />

          <div>
            <h1>Bethesda AI</h1>

            <p>
              Rural Healthcare Assistant
            </p>
          </div>
        </div>

        <div
          style={{
            height: "500px",
            overflowY: "auto",
            padding: "10px",
            border: "1px solid #ddd",
            borderRadius: "12px",
            marginBottom: "20px",
          }}
        >
          {chat.map((msg, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.3,
              }}
              style={{
                display: "flex",
                justifyContent:
                  msg.role === "user"
                    ? "flex-end"
                    : "flex-start",
                marginBottom: "10px",
              }}
            >
              <div
                style={{
                  maxWidth: "70%",
                  padding: "12px",
                  borderRadius: "12px",
                  background:
                    msg.role === "user"
                      ? "#2563eb"
                      : "#e5e7eb",
                  color:
                    msg.role === "user"
                      ? "white"
                      : "black",
                }}
              >
                {msg.text}
              </div>
            </motion.div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            gap: "10px",
          }}
        >
          <input
            type="text"
            placeholder="Ask Bethesda..."
            value={message}
            onChange={(e) =>
              setMessage(e.target.value)
            }
            style={{
              flex: 1,
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid #ccc",
            }}
          />

          <button
            onClick={sendMessage}
            style={{
              border: "none",
              background: "#2563eb",
              color: "white",
              padding: "12px 20px",
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            <Send />
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;