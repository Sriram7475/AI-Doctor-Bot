import TypingMessage from "./TypingMessage";
import { formatAnswer } from "../utils/formatAnswer";

export default function Message({ role, text, thinking }) {
  if (thinking) {
    return (
      <div className="message assistant thinking">
        <div className="bubble">Thinking<span className="dots"></span></div>
      </div>
    );
  }

  if (role === "assistant") {
    return (
      <div className="message assistant">
        <TypingMessage text={formatAnswer(text)} />
      </div>
    );
  }

  return (
    <div className="message user">
      <div className="bubble">{text}</div>
    </div>
  );
}
