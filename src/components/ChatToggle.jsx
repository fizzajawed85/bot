// src/components/ChatToggle.jsx
import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function ChatToggle({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 w-16 h-16 bg-rainbow-blue text-white rounded-full shadow-lg hover:scale-105 transition flex items-center justify-center"
    >
      <MessageCircle size={28} />
    </button>
  );
}
