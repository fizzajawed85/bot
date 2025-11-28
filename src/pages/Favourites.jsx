// src/pages/FavouritesPage.jsx
import React, { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "../firebase/config";
import { useAuth } from "../contexts/AuthContext";
import MagicCard from "../components/MagicCard";

export default function FavouritesPage() {
  const { user } = useAuth();
  const [favObjects, setFavObjects] = useState([]);
  const [favStories, setFavStories] = useState([]);

  useEffect(() => {
    if (!user) return;

    const objRef = ref(db, `users/${user.uid}/favourites/objects`);
    const storyRef = ref(db, `users/${user.uid}/favourites/stories`);

    onValue(objRef, snapshot => {
      if (snapshot.exists()) setFavObjects(Object.values(snapshot.val()));
      else setFavObjects([]);
    });

    onValue(storyRef, snapshot => {
      if (snapshot.exists()) setFavStories(Object.values(snapshot.val()));
      else setFavStories([]);
    });
  }, [user]);

  const isEmpty = favObjects.length === 0 && favStories.length === 0;

  // Remove a card from favourites UI when unfavourited
  const handleRemoveFavourite = (removedCard, type) => {
    if (type === "objects") {
      setFavObjects(prev => prev.filter(obj => obj.name !== removedCard.name));
    } else if (type === "stories") {
      setFavStories(prev => prev.filter(story => story.title !== removedCard.title));
    }
  };

  return (
    <div className="p-4 flex flex-col gap-6">
      {/* Main heading */}
      <h1 className="text-3xl font-extrabold mb-6 text-es-text dark:text-es-text-dark">
        My Favourites
      </h1>

      {isEmpty && (
        <p className="text-center text-es-text dark:text-es-text-dark">
          No favourites yet. Go add some from objects or stories pages!
        </p>
      )}

      {/* Objects Section */}
      {favObjects.length > 0 && (
        <div>
          <h2 className="font-semibold text-xl mb-3 text-es-yellow dark:text-es-yellow-dark border-b-2 border-es-yellow dark:border-es-yellow-dark pb-1">
            Objects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {favObjects.map(obj => (
              <MagicCard
                key={obj.name || obj.id}
                card={obj}
                type="objects"
                handleFavouriteChange={() => handleRemoveFavourite(obj, "objects")}
              />
            ))}
          </div>
        </div>
      )}

      {/* Stories Section */}
      {favStories.length > 0 && (
        <div>
          <h2 className="font-semibold text-xl mb-3 mt-6 text-es-blue dark:text-es-blue-dark border-b-2 border-es-blue dark:border-es-blue-dark pb-1">
            Stories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {favStories.map(story => (
              <MagicCard
                key={story.title || story.id}
                card={story}
                type="stories"
                handleFavouriteChange={() => handleRemoveFavourite(story, "stories")}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
