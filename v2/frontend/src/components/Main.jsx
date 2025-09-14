import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { io } from 'socket.io-client';
import ReactMarkdown from 'react-markdown';

// replace with your backend URL
// const socket = io('http://localhost:8000');

const socket = io('http://localhost:8000', {
    withCredentials: true,
});

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export const Main = () => {
  const query = useQuery();
  const [input, setInput] = useState('');
  const [allMessages, setAllMessages] = useState([]);
  const [streamingBot, setStreamingBot] = useState('');
  const chatEndRef = useRef(null);

  // Replace these with actual dynamic values
  const sessionId = query.get('sessionId');
  const username = query.get('username');
  const role = query.get('role');

  useEffect(() => {
    if (sessionId && username && role) {
      socket.emit('joinSession', { sessionId, username, role });
    }

    socket.on('botToken', (data) => {
      setStreamingBot(prev => prev + data.token);
    });

    socket.on('botMessage', (msg) => {
      setAllMessages(prev => [
        ...prev,
        { text: msg.text, sender: 'bot', timestamp: Date.now(), id: Date.now() + Math.random() },
      ]);
      setStreamingBot('');
    });

    socket.on('connect', () => {
      console.log('Socket connected:', socket.id);
    });

    socket.on('disconnect', (reason) => {
      console.log('Socket disconnected:', reason);
    });

    return () => {
      socket.off('botMessage').off('botToken').off('connect').off('disconnect');
    };
  }, [sessionId, username, role]);

  useEffect(() => {
    // Scroll smoothly to the bottom when messages or streaming bot updates
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [allMessages, streamingBot]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const newUserMsg = { text: input, sender: 'user', timestamp: Date.now(), id: Date.now() + Math.random() };
    setAllMessages(prev => [...prev, newUserMsg]);
    socket.emit('userMessage', { sessionId, message: input });
    setInput('');
  };

  return (
    <div className="mt-20 min-h-screen max-h-%90 flex flex-col md:flex-row bg-gray-100">
      
      {/* Bot Messages Panel (could be video or other content) */}
      <div className="md:w-2/4 w-full flex flex-col p-8 bg-white border-r overflow-y-auto">
        <h1 className="text-4xl font-bold text-black mb-6">Video Interface</h1>
        {/* Add video or bot-related content here */}
      </div>

      {/* Chat Panel */}
      <div className="md:w-2/4 w-full flex flex-col p-8 bg-black">

        {/* Chat Messages Container */}
        <div
          style={{
            flexGrow: 1,
            border: '2px solid #000',
            borderRadius: '20px',
            overflowY: 'auto',
            maxHeight: '90vh',
            minHeight: '400px',
            overflowX: 'hidden',
            padding: '1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
          }}
          className="bg-[#3B3B3B] opacity-90 rounded-2xl"
        >
          {[...allMessages]
            .sort((a, b) => a.timestamp - b.timestamp)
            .map(msg => (
              <div
                key={msg.id}
                className={
                  msg.sender === 'bot'
                    ? 'p-4 bg-blue-200 rounded-lg self-start max-w-[90%]'
                    : 'p-3 bg-green-500 rounded-2xl max-w-[80%] self-end text-white'
                }
              >
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>
            ))
          }
          {/* Streaming bot typing effect */}
          {streamingBot && (
            <div className="p-4 bg-blue-100 rounded-lg self-start max-w-[90%] opacity-80">
              {streamingBot}
              <span className="animate-pulse">|</span>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input + Send button container */}
        <div className="flex gap-2 mt-4">
          <input
            type="text"
            placeholder="Type your message..."
            className="flex-grow p-3 rounded-2xl border border-gray-300 focus:ring-2 focus:ring-blue-400"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          />
          <button
            onClick={sendMessage}
            className="px-6 py-3 bg-blue-600 text-white rounded-2xl hover:bg-blue-700"
          >
            Send
          </button>
        </div>

      </div>
    </div>
  );
};
