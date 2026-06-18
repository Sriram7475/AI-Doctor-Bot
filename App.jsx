import { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatArea from "./components/ChatArea";
import "./App.css";

export default function App() {
  const [chats, setChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);

  const activeChat = chats.find(c => c.id === activeChatId);

  const newChat = () => {
    const chat = {
      id: Date.now(),
      title: "New chat",
      messages: []
    };
    setChats([chat, ...chats]);
    setActiveChatId(chat.id);
  };

  const sendMessage = async (text) => {
    if (!text.trim()) return;

    let updatedChats = [...chats];
    let chatIndex = updatedChats.findIndex(c => c.id === activeChatId);

    if (chatIndex === -1) {
      newChat();
      chatIndex = 0;
    }

    updatedChats[chatIndex].messages.push({
      role: "user",
      content: text
    });

    updatedChats[chatIndex].messages.push({
      role: "assistant",
      content: "Thinking...",
      thinking: true
    });

    updatedChats[chatIndex].title =
      updatedChats[chatIndex].title === "New chat"
        ? text
        : updatedChats[chatIndex].title;

    setChats([...updatedChats]);

    try {
      const res = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text })
      });

      const data = await res.json();

      updatedChats[chatIndex].messages =
        updatedChats[chatIndex].messages.filter(m => !m.thinking);

      updatedChats[chatIndex].messages.push({
        role: "assistant",
        content: data.answer
      });

      setChats([...updatedChats]);
    } catch {
      updatedChats[chatIndex].messages =
        updatedChats[chatIndex].messages.filter(m => !m.thinking);

      updatedChats[chatIndex].messages.push({
        role: "assistant",
        content: "⚠️ Backend not reachable"
      });

      setChats([...updatedChats]);
    }
  };

  return (
    <div className="app">
      <Sidebar
        chats={chats}
        activeChatId={activeChatId}
        onSelect={setActiveChatId}
        onNewChat={newChat}
      />
      <ChatArea chat={activeChat} onSend={sendMessage} />
    </div>
  );
}
