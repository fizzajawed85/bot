// src/components/ChatbotPopup.jsx
import React, { useState, useEffect, useMemo } from "react";
import { useAuth } from "../contexts/AuthContext";
import { ref, onValue } from "firebase/database";
import { db } from "../firebase/config";
import { MessageCircle, X, Star, Check, BookOpen, Trash2, Send } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ChatbotPopup() {
  useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);
  const [suggestion, setSuggestion] = useState(null);
  const [objects, setObjects] = useState([]);
  const [stories, setStories] = useState([]);
  const [quickMode, setQuickMode] = useState(null); // 'objects' | 'stories' | null

  const normalizeText = (text) =>
    String(text || "")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();

  const pickSomeStable = (arr, n = 6) => {
    const list = Array.isArray(arr) ? arr.filter(Boolean) : [];
    return list.slice(0, n);
  };

  const seededShuffle = (arr, seedStr) => {
    const list = Array.isArray(arr) ? arr.filter(Boolean) : [];
    const copy = [...list];

    // simple deterministic hash
    let h = 2166136261;
    for (let i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }

    // mulberry32 PRNG
    const rand = () => {
      let t = (h += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const togglePopup = () => {
    setOpen(!open);
    if(!open){
      setQuickMode(null);
      setMessages([
        {
          from: "bot",
          text: (
            <span>
              👋 Hi! I&apos;m Magi. Tap a button below or click a suggestion. You can also type:{" "}
              <b>list objects</b> / <b>list stories</b>.
            </span>
          ),
        },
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

  const objectChips = useMemo(() => {
    const seed = `objects:${objects.length}:${objects[0]?.name || ""}`;
    return seededShuffle(objects, seed);
  }, [objects]);

  const storyChips = useMemo(() => {
    const seed = `stories:${stories.length}:${stories[0]?.title || ""}`;
    return seededShuffle(stories, seed);
  }, [stories]);

  const handleSend = (rawText) => {
    const textToSend = String(rawText ?? query ?? "").trim();
    if(!textToSend) return;
    const newMessage = { from: "kid", text: textToSend };
    setMessages(prev => [...prev, newMessage]);

    let responseText = "I don't have info about that. Try another object or story.";
    let foundSuggestion = null;
    const lowerQuery = normalizeText(textToSend);

    // Small talk + list query
    if (lowerQuery === "help" || lowerQuery === "commands") {
      responseText =
        "Try: 'list objects', 'list stories', or type an object/story name (e.g. 'ball', 'the traveling ball').";
    }
    else if(lowerQuery === "salam" || lowerQuery === "assalam o alaikum" || lowerQuery === "assalamualaikum") {
      responseText = "Walaikum salam! How can I help you today?";
    }
    else if(lowerQuery === "hi" || lowerQuery === "hello" || lowerQuery === "hey") {
      responseText = "Hello! Ask me about objects or stories.";
    }
    else if(lowerQuery === "thank you" || lowerQuery === "thanks" || lowerQuery === "shukriya") {
      responseText = "You're welcome! Do you want to see the next object or story?";
    }
    else if(
      lowerQuery === "which objects do you have" ||
      lowerQuery === "list objects" ||
      lowerQuery === "objects"
    ) {
      setQuickMode("objects");
      responseText = "Here are the objects I have: " + objects.map(o => o.name).join(", ");
    }
    else if(
      lowerQuery === "which stories do you have" ||
      lowerQuery === "list stories" ||
      lowerQuery === "stories"
    ) {
      setQuickMode("stories");
      responseText = "Here are the stories I have: " + stories.map(s => s.title).join(", ");
    }
    else {
      if (objects.length === 0 && stories.length === 0) {
        responseText = "I'm still loading data. Please check internet/Firebase rules, then try again.";
        setSuggestion(null);
        setMessages(prev => [...prev, { from: "bot", text: responseText }]);
        setQuery("");
        return;
      }

      // Object match
      const objFound =
        objects.find(o => normalizeText(o.name) === lowerQuery) ||
        objects.find(o => lowerQuery.includes(normalizeText(o.name)));
      if(objFound){
        setQuickMode("objects");
        responseText = (
          <span>
            <BookOpen size={16} className="inline"/> Found object "{objFound.name}"! Click Yes to see its Magic Card.
          </span>
        );
        foundSuggestion = { type: "object", data: objFound };
      }

      // Story match
      const storyFound =
        stories.find(s => normalizeText(s.title) === lowerQuery) ||
        stories.find(s => lowerQuery.includes(normalizeText(s.title)));
      if(storyFound){
        setQuickMode("stories");
        responseText = (
          <span>
            <BookOpen size={16} className="inline"/> Found story "{storyFound.title}"! Click Yes to read it.
          </span>
        );
        foundSuggestion = { type: "story", data: storyFound };
      }
    }

    setSuggestion(foundSuggestion);
    setMessages(prev => [...prev, { from: "bot", text: responseText }]);
    setQuery("");
  };

  const handleYes = () => {
    if(!suggestion) return;

    if(suggestion.type === "object"){
      navigate(`/objects/${encodeURIComponent(suggestion.data.name.toLowerCase())}`);
    } else if(suggestion.type === "story"){
      navigate(`/stories/${encodeURIComponent(suggestion.data.title.toLowerCase())}`);
    }

    setMessages(prev => [...prev, { from:"bot", text: <span><Check size={16} className="inline"/> Redirecting...</span> }]);
    setSuggestion(null);
  };

  return (
    <>
      <button 
        className="fixed bottom-6 right-6 bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-500 p-4 rounded-full shadow-lg text-white hover:scale-110 transition"
        onClick={togglePopup}
      >
        <MessageCircle size={28} />
      </button>

      {open && (
        <div className="fixed bottom-20 left-4 right-4 md:left-auto md:right-6 md:w-96 bg-white dark:bg-gray-900 shadow-2xl rounded-xl flex flex-col overflow-hidden max-h-[70vh]">
          
          {/* Header */}
          <div className="flex items-center justify-between p-3 bg-gradient-to-r from-cyan-300 via-pink-400 to-gray-400 dark:from-gray-900 dark:to-gray-700 text-gray-900 dark:text-gray-300">
            <div className="flex items-center gap-2">
              <img src="/img/bot.png" alt="Kido Logo" className="w-14 h-12 rounded-full"/>
              <span className="font-extrabold text-2xl">Magi</span>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={clearChat} className="hover:bg-white/30 p-1 rounded-full"><Trash2 size={16} /></button>
              <button onClick={togglePopup} className="hover:bg-white/30 p-1 rounded-full"><X size={16} /></button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-3 overflow-auto fancy-scrollbar flex flex-col gap-2 bg-gray-50 dark:bg-gray-800">
            {messages.map((m,i)=>(
              <div key={i} className={`p-2 rounded-lg max-w-[80%] ${m.from==="kid"?"self-end bg-yellow-300 dark:bg-yellow-500":"self-start bg-white dark:bg-gray-700"}`}>
                {m.text}
              </div>
            ))}
          </div>

          {/* Quick actions + suggestions */}
          <div className="p-2 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
            <div className="flex gap-2">
              <button
                onClick={() => handleSend("list objects")}
                className="flex-1 text-sm px-3 py-2 rounded-lg bg-indigo-500 text-white hover:bg-indigo-600 transition"
              >
                Show Objects
              </button>
              <button
                onClick={() => handleSend("list stories")}
                className="flex-1 text-sm px-3 py-2 rounded-lg bg-purple-500 text-white hover:bg-purple-600 transition"
              >
                Show Stories
              </button>
            </div>

            <div className="mt-2 flex flex-wrap gap-2 max-h-24 overflow-auto fancy-scrollbar">
              {quickMode !== "stories" &&
                pickSomeStable(objectChips, 6).map((o) => (
                  <button
                    key={o?.name}
                    onClick={() => handleSend(o?.name)}
                    className="text-xs px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                    title="Click to ask"
                  >
                    {o?.name}
                  </button>
                ))}

              {quickMode !== "objects" &&
                pickSomeStable(storyChips, 6).map((s) => (
                  <button
                    key={s?.title}
                    onClick={() => handleSend(s?.title)}
                    className="text-xs px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                    title="Click to ask"
                  >
                    {s?.title}
                  </button>
                ))}
            </div>
          </div>

          {/* Suggestion Yes Button */}
          {suggestion && 
            <div className="p-2 border-t border-gray-200 dark:border-gray-700">
              <button onClick={handleYes} className="bg-green-500 text-white px-3 py-1 rounded-lg w-full flex items-center justify-center gap-1">
                <Star size={16}/> Yes
              </button>
            </div>
          }

          {/* Input */}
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
              onClick={() => handleSend()} 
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
