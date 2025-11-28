import React, { useEffect, useState } from "react";
import { ref, get, set } from "firebase/database";
import { db } from "../firebase/config";
import MagicCard from "../components/MagicCard";
import { useAuth } from "../contexts/AuthContext";

export default function Stories() {
  const { user } = useAuth();
  const [stories, setStories] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchStories = async () => {
      const snap = await get(ref(db, 'stories'));
      if(snap.exists()){
        setStories(Object.values(snap.val()));
      }
    }
    fetchStories();
  }, []);

  const filtered = stories.filter(story => story.title.toLowerCase().includes(search.toLowerCase()));

  const handleReadStory = async (story) => {
    if(!user) return;
    // save to user's favourites stories
    await set(ref(db, `users/${user.uid}/favourites/stories/${story.key}`), story);
    alert(`Story "${story.title}" saved to your collection!`);
  }

  return (
    <div className="p-6 flex flex-col gap-6">
      <h1 className="text-3xl font-bold text-rainbow-red">Magic Stories</h1>
      <input 
        type="text" 
        placeholder="Search Stories..." 
        value={search} 
        onChange={e=>setSearch(e.target.value)} 
        className="p-2 rounded-lg border border-es-muted-dark dark:bg-es-bg-dark"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filtered.map(story => (
          <div key={story.key} onClick={()=>handleReadStory(story)}>
            <MagicCard card={story} />
          </div>
        ))}
      </div>
    </div>
  );
}
