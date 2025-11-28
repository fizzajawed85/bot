import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { ref, onValue, set } from "firebase/database";
import { db } from "../firebase/config";
import { MessageCircle, X, Star, Check, BookOpen, Trash2, Send } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ChatbotPopup() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);
  const [suggestion, setSuggestion] = useState(null);
  const [objects, setObjects] = useState([]);
  const [stories, setStories] = useState([]);

  const togglePopup = () => {
    setOpen(!open);
    if(!open) {
      setMessages([
        { from: "bot", text: "👋 Hi! I'm Kido, your Magic Learning Bot. Ask me about objects or stories!" }
      ]);
    }
  };

  const clearChat = () => {
    setMessages([]);
    setSuggestion(null);
  };

  useEffect(() => {
    const objRef = ref(db, "objects");
    const storyRef = ref(db, "stories");

    onValue(objRef, snapshot => {
      if(snapshot.exists()) setObjects(Object.values(snapshot.val()));
    });

    onValue(storyRef, snapshot => {
      if(snapshot.exists()) setStories(Object.values(snapshot.val()));
    });
  }, []);

  const handleSend = () => {
    if(!query) return;
    const newMessage = { from: "kid", text: query };
    setMessages(prev => [...prev, newMessage]);

    let responseText = "I don't have info about that. Try another object or story.";
    let foundSuggestion = null;
    const lowerQuery = query.toLowerCase().trim();

    // Optional small talk + list query
    if(lowerQuery === "salam") responseText = "Hi! How can I help you today?";
    else if(lowerQuery === "hi") responseText = "Hello! Ask me about objects or stories.";
    else if(lowerQuery === "thank you" || lowerQuery === "thanks") responseText = "You're welcome! Do you want to see the next object or story?";
    else if(lowerQuery === "which objects do you have?" || lowerQuery === "list objects") {
      responseText = "Here are the objects I have: " + objects.map(o => o.name).join(", ");
    }
    else if(lowerQuery === "which stories do you have?" || lowerQuery === "list stories") {
      responseText = "Here are the stories I have: " + stories.map(s => s.title).join(", ");
    }
    else {
      // Object match
      const objFound = objects.find(o => o.name.toLowerCase() === lowerQuery);
      if(objFound){
        responseText = (
          <span>
            <BookOpen size={16} className="inline"/> Found object "{objFound.name}"! Click Yes to see its Magic Card.
          </span>
        );
        foundSuggestion = { type: "object", data: objFound };
      }
      // Story match
      const storyFound = stories.find(s => s.title.toLowerCase() === lowerQuery);
      if(storyFound){
        responseText = (
          <span>
            <BookOpen size={16} className="inline"/> Found story "{storyFound.title}"! Click Yes to read it.
          </span>
        );
        foundSuggestion = { type: "story", data: storyFound };
      }
    }

    setSuggestion(foundSuggestion);
    setMessages(prev => [...prev, { from:"bot", text: responseText }]);
    setQuery("");
  };

  const handleYes = () => {
    if(!suggestion) return;

    if(suggestion.type === "object"){
      if(user){
        set(ref(db, `users/${user.uid}/favourites/objects/${suggestion.data.name}`), suggestion.data);
      }
      navigate(`/objects/${encodeURIComponent(suggestion.data.name)}`);
    } else if(suggestion.type === "story"){
      navigate(`/stories/${encodeURIComponent(suggestion.data.title)}`);
    }

    setMessages(prev => [...prev, { from:"bot", text: <span><Check size={16} className="inline"/> Redirecting...</span> }]);
    setSuggestion(null);
  };

  return (
    <>
      {/* Chatbot Button */}
      <button 
        className="fixed bottom-6 right-6 bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-500 p-4 rounded-full shadow-lg text-white hover:scale-110 transition"
        onClick={togglePopup}
      >
        <MessageCircle size={28} />
      </button>

      {/* Chatbot Popup */}
      {open && (
        <div className="fixed bottom-20 right-6 w-80 md:w-96 bg-white dark:bg-gray-900 shadow-2xl rounded-xl flex flex-col overflow-hidden">
          
          {/* Header */}
          <div className="flex items-center justify-between p-3 bg-gradient-to-r from-cyan-300 via-pink-400 to-gray-400 dark:from-gray-900 dark:to-gray-700 text-gray-900 dark:text-gray-300">
            <div className="flex items-center gap-2">
              <img src="/img/bot.png" alt="Kido Logo" className="w-12 h-10 rounded-full"/>
              <span className="font-extrabold text-2xl">Kido</span>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={clearChat} className="hover:bg-white/30 p-1 rounded-full"><Trash2 size={16} /></button>
              <button onClick={togglePopup} className="hover:bg-white/30 p-1 rounded-full"><X size={16} /></button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-3 overflow-auto flex flex-col gap-2 max-h-96 bg-gray-50 dark:bg-gray-800">
            {messages.map((m,i)=>(
              <div key={i} className={`p-2 rounded-lg max-w-[80%] ${m.from==="kid"?"self-end bg-yellow-300 dark:bg-yellow-500":"self-start bg-white dark:bg-gray-700"}`}>
                {m.text}
              </div>
            ))}
          </div>

          {/* Suggestion Yes Button */}
          {suggestion && 
            <div className="p-2 border-t border-gray-200 dark:border-gray-700">
              <button onClick={handleYes} className="bg-green-500 text-white px-3 py-1 rounded-lg w-full flex items-center justify-center gap-1">
                <Star size={16}/> Yes
              </button>
            </div>
          }

          {/* Input / Send Bar */}
          <div className="flex items-center gap-2 p-3 border-t border-gray-200 dark:border-gray-700">
            <input 
              type="text" 
              value={query} 
              onChange={e=>setQuery(e.target.value)} 
              placeholder="Ask about object or story..." 
              className="flex-1 p-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-900"
              onKeyDown={e=>e.key==='Enter' && handleSend()}
            />
            <button 
              onClick={handleSend} 
              className="bg-sky-400 text-white p-3 rounded-full flex items-center justify-center shadow-lg"
              title="Send"
            >
              <Send size={20}/>
            </button>
          </div>

        </div>
      )}
    </>
  );
}
