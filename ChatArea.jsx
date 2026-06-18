import { useState, useEffect, useRef } from "react";
import Message from "./Message";

export default function ChatArea({ chat, onSend }) {
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  return (
    <div className="chat-container">
      <div className="messages">
        {chat?.messages.map((m, i) => (
          <Message
            key={i}
            role={m.role}
            text={m.content}
            thinking={m.thinking}
          />
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="input-bar">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Ask a medical question..."
          onKeyDown={e => {
            if (e.key === "Enter") {
              onSend(input);
              setInput("");
            }
          }}
        />
        <button onClick={() => { onSend(input); setInput(""); }}>
          ➤
        </button>
      </div>
    </div>
  );
}
