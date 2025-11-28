import React, { useEffect, useState } from 'react';
import { ref, get } from 'firebase/database';
import { db } from '../firebase/config';
import { useAuth } from '../contexts/AuthContext';
import MagicCard from '../components/MagicCard';

export default function Favourites() {
  const { user } = useAuth();
  const [favourites, setFavourites] = useState([]);

  useEffect(() => {
    if(!user) return;
    const fetchFav = async () => {
      const snap = await get(ref(db, `users/${user.uid}/favourites`));
      if(snap.exists()){
        const objs = snap.val();
        const allFav = [
          ...Object.values(objs.objects || {}),
          ...Object.values(objs.stories || {})
        ];
        setFavourites(allFav);
      }
    };
    fetchFav();
  }, [user]);

  return (
    <div className="p-6 flex flex-col gap-6">
      <h1 className="text-3xl font-bold heading text-rainbow-purple">Your Magic Cards</h1>
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-4">
        {favourites.map((fav,i)=><MagicCard key={i} card={fav} />)}
      </div>
    </div>
  );
}
