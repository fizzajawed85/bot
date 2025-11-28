import React, { useEffect, useState } from 'react';
import { ref, get, set } from 'firebase/database';
import { db } from '../firebase/config';
import MagicCard from '../components/MagicCard';
import { useAuth } from '../contexts/AuthContext';

export default function Stories() {
  const { user } = useAuth();
  const [stories, setStories] = useState([]);

  useEffect(() => {
    const fetchStories = async () => {
      const snap = await get(ref(db, 'stories'));
      if(snap.exists()){
        setStories(Object.values(snap.val()));
      }
    };
    fetchStories();
  }, []);

  const markRead = async (story) => {
    if(!user) return;
    await set(ref(db, `users/${user.uid}/favourites/stories/${story.key}`), story);
  };

  return (
    <div className="p-6 flex flex-col gap-6">
      <h1 className="text-3xl font-bold heading text-rainbow-purple">Stories</h1>
      <div className="grid md:grid-cols-2 sm:grid-cols-1 gap-4">
        {stories.map((story,i)=>(
          <div key={i} className="flex flex-col gap-2">
            <MagicCard card={story} />
            <button onClick={()=>markRead(story)} className="bg-rainbow-blue text-white px-3 py-1 rounded-lg flex items-center gap-1">Mark as Read</button>
          </div>
        ))}
      </div>
    </div>
  );
}
