import { useState } from 'react';

const Chat = () => {
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<{ user: string; bot: string }[]>([]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const response = await fetch('http://localhost:5000/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message }),
    });

    const data = await response.json();

    setChatHistory([...chatHistory, { user: message, bot: data.reply }]);
    setMessage('');
  };

  return (
    <div className="chat-container">
      <div className="chat-history">
        {chatHistory.map((chat, index) => (
          <div key={index}>
            <div className="message user-message">
              <strong>你:</strong> {chat.user}
            </div>
            <div className="message bot-message">
              <strong>AI:</strong> {chat.bot}
            </div>
          </div>
        ))}
      </div>
      <div className="input-container">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="請輸入你想說的話..."
        />
        <button onClick={sendMessage}>發送</button>
      </div>
    </div>
  );
};

export default Chat;