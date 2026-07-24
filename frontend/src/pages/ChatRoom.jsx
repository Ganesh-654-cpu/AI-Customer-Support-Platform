import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMessages, getWebSocketURL } from '../services/chatService';

function ChatRoom() {
  const { ticketId } = useParams();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [connected, setConnected] = useState(false);
  const socketRef = useRef(null);
  const bottomRef = useRef(null);

  const email = localStorage.getItem('email');
  const role = localStorage.getItem('role');

  // Purane messages load karo
  useEffect(() => {
    getMessages(ticketId).then((res) => setMessages(res.data));
  }, [ticketId]);

  // WebSocket connect karo
  useEffect(() => {
    const socket = new WebSocket(getWebSocketURL(ticketId));
    socketRef.current = socket;

    socket.onopen = () => setConnected(true);
    socket.onclose = () => setConnected(false);

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setMessages((prev) => [...prev, {
        sender_email: data.sender_email,
        sender_role: data.sender_role,
        text: data.message,
        created_at: new Date().toISOString(),
      }]);
    };

    return () => socket.close();
  }, [ticketId]);

  // Naya message aane pe niche scroll karo
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim() || !socketRef.current) return;

    socketRef.current.send(JSON.stringify({
      message: input,
      sender_email: email,
      sender_role: role,
    }));

    setInput('');
  };

  return (
    <div className="min-h-screen bg-base font-body flex flex-col">
      {/* Header */}
      <div className="border-b border-white/10 bg-panel/50 backdrop-blur-sm px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/dashboard')}
            className="text-slate-400 hover:text-white transition"
          >
            ← Back
          </button>
          <h1 className="font-display text-lg font-semibold text-white">
            Ticket Chat
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${connected ? 'bg-emerald-400' : 'bg-rose-400'}`}></span>
          <span className="text-slate-500 text-xs">
            {connected ? 'Connected' : 'Disconnected'}
          </span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-3 max-w-3xl mx-auto w-full">
        {messages.length === 0 && (
          <p className="text-slate-600 text-center py-12">
            No messages yet. Say hello 👋
          </p>
        )}

        {messages.map((msg, i) => {
          const isMe = msg.sender_email === email;
          return (
            <div key={i} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs sm:max-w-md px-4 py-2.5 rounded-2xl ${
                isMe
                  ? 'bg-cyan-glow text-base rounded-br-sm'
                  : 'bg-panel border border-white/10 text-white rounded-bl-sm'
              }`}>
                {!isMe && (
                  <p className="text-xs text-slate-400 mb-1 capitalize">{msg.sender_role}</p>
                )}
                <p className="text-sm">{msg.text}</p>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef}></div>
      </div>

      {/* Input */}
      <form onSubmit={sendMessage} className="border-t border-white/10 bg-panel/50 backdrop-blur-sm px-6 py-4">
        <div className="max-w-3xl mx-auto flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 px-4 py-2.5 rounded-lg bg-base border border-white/10 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-glow transition"
          />
          <button
            type="submit"
            className="bg-cyan-glow hover:bg-cyan-400 text-base font-semibold px-5 py-2.5 rounded-lg transition"
          >
            Send
          </button>
        </div>
      </form>
    </div>
  );
}

export default ChatRoom;