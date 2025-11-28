import React, { useState, useEffect } from "react";
import { Star, Info } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { ref, set, remove, get } from "firebase/database";
import { db } from "../firebase/config";

export default function MagicCard({ card, type = "objects", handleFavouriteChange }) {
  const { user } = useAuth();
  const [added, setAdded] = useState(false);

  // Only auto-check if story
  useEffect(() => {
    if (type === "stories" && user && card) {
      const key = card.title;
      const favRef = ref(db, `users/${user.uid}/favourites/stories/${key}`);
      get(favRef).then(snapshot => {
        if (snapshot.exists()) setAdded(true);
      });
    }
  }, [user, card, type]);

  if (!card) return null;

  const handleFavourite = async () => {
    if (!user) return alert("Login to add favourites!");
    const key = type === "stories" ? card.title : card.name;
    const favRef = ref(db, `users/${user.uid}/favourites/${type}/${key}`);

    try {
      if (!added) {
        await set(favRef, card);
        setAdded(true);
      } else {
        await remove(favRef);
        setAdded(false);
        // Notify parent (Objects page) to remove from UI if desired
        if (type === "objects" && handleFavouriteChange) {
          handleFavouriteChange(key);
        }
      }
    } catch (error) {
      console.error("Favourite toggle failed:", error);
    }
  };

  return (
    <div className="bg-es-card dark:bg-es-card-dark p-5 rounded-xl shadow-es-md hover:scale-105 transition cursor-pointer flex flex-col gap-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h3 className="font-extrabold text-2xl text-rainbow-blue">{card.name || card.title}</h3>
        <div className="flex items-center gap-2">
          <button
            onClick={handleFavourite}
            className="hover:scale-110 transition"
          >
            <Star size={24} className={`text-rainbow-yellow ${added ? "fill-current" : ""}`} />
          </button>
          <Info size={18} className="text-rainbow-red" />
        </div>
      </div>

      {/* Category */}
      {card.category && (
        <span className="text-sm text-es-text dark:text-es-text-dark font-medium">
          Category: {card.category}
        </span>
      )}

      {/* Fun Facts */}
      {card.funFacts?.length > 0 && (
        <div>
          <h4 className="font-semibold text-es-text dark:text-es-text-dark">Fun Facts:</h4>
          <ul className="list-disc list-inside text-sm text-es-text dark:text-es-text-dark">
            {card.funFacts.map((fact, idx) => <li key={idx}>{fact}</li>)}
          </ul>
        </div>
      )}

      {/* Drawing Steps */}
      {card.drawingSteps?.length > 0 && (
        <div>
          <h4 className="font-semibold text-es-text dark:text-es-text-dark">Drawing Steps:</h4>
          <ol className="list-decimal list-inside text-sm text-es-text dark:text-es-text-dark">
            {card.drawingSteps.map((step, idx) => <li key={idx}>{step}</li>)}
          </ol>
        </div>
      )}

      {/* Uses */}
      {card.uses?.length > 0 && (
        <div>
          <h4 className="font-semibold text-es-text dark:text-es-text-dark">Uses:</h4>
          <ul className="list-disc list-inside text-sm text-es-text dark:text-es-text-dark">
            {card.uses.map((use, idx) => <li key={idx}>{use}</li>)}
          </ul>
        </div>
      )}

      {/* Safety Tips */}
      {card.safetyTips?.length > 0 && (
        <div>
          <h4 className="font-semibold text-es-text dark:text-es-text-dark">Safety Tips:</h4>
          <ul className="list-disc list-inside text-sm text-es-text dark:text-es-text-dark">
            {card.safetyTips.map((tip, idx) => <li key={idx}>{tip}</li>)}
          </ul>
        </div>
      )}

      {/* Story */}
      {card.story && (
        <div>
          <h4 className="font-semibold text-es-text dark:text-es-text-dark">Story:</h4>
          {Array.isArray(card.story)
            ? card.story.map((p, idx) => <p key={idx} className="text-sm text-es-text dark:text-es-text-dark">{p}</p>)
            : <p className="text-sm text-es-text dark:text-es-text-dark">{card.story}</p>
          }
        </div>
      )}
    </div>
  );
}
