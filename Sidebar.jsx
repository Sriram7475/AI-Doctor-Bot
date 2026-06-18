export default function Sidebar({ chats, activeChatId, onSelect, onNewChat }) {
  return (
    <div className="sidebar">
      <button className="new-chat" onClick={onNewChat}>+ New chat</button>

      {chats.map(chat => (
        <div
          key={chat.id}
          className={`chat-item ${chat.id === activeChatId ? "active" : ""}`}
          onClick={() => onSelect(chat.id)}
        >
          {chat.title}
        </div>
      ))}
    </div>
  );
}
