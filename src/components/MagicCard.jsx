import React, { useState } from "react";
import { Star, Info } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { ref, set } from "firebase/database";
import { db } from "../firebase/config";

export default function MagicCard({ card }) {
  const { user } = useAuth();
  const [added, setAdded] = useState(false);

  if (!card) return null;

  const handleFavourite = async () => {
    if (!user) return alert("Login to add favourites!");
    await set(ref(db, `users/${user.uid}/favourites/objects/${card.name}`), card);
    setAdded(true);
  };

  return (
    <div className="bg-es-card dark:bg-es-card-dark p-5 rounded-xl shadow-es-md hover:scale-105 transition cursor-pointer flex flex-col gap-4">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <h3 className="font-extrabold text-2xl text-rainbow-blue">{card.name || card.title}</h3>
        <div className="flex items-center gap-2">
          <button onClick={handleFavourite} disabled={added} className="hover:scale-110 transition">
            <Star size={24} className={`text-rainbow-yellow ${added ? "opacity-70" : ""}`} />
          </button>
          <Info size={18} className="text-rainbow-red"/>
        </div>
      </div>

      {/* Category */}
      {card.category && (
        <span className="text-sm text-es-text dark:text-es-text-dark font-medium">
          Category: {card.category}
        </span>
      )}

      {/* Fun Facts */}
      {card.funFacts && card.funFacts.length > 0 && (
        <div>
          <h4 className="font-semibold text-es-text dark:text-es-text-dark">Fun Facts:</h4>
          <ul className="list-disc list-inside text-sm text-es-text dark:text-es-text-dark">
            {card.funFacts.map((fact, idx) => (
              <li key={idx}>{fact}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Drawing Steps */}
      {card.drawingSteps && card.drawingSteps.length > 0 && (
        <div>
          <h4 className="font-semibold text-es-text dark:text-es-text-dark">Drawing Steps:</h4>
          <ol className="list-decimal list-inside text-sm text-es-text dark:text-es-text-dark">
            {card.drawingSteps.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
        </div>
      )}

      {/* Uses */}
      {card.uses && card.uses.length > 0 && (
        <div>
          <h4 className="font-semibold text-es-text dark:text-es-text-dark">Uses:</h4>
          <ul className="list-disc list-inside text-sm text-es-text dark:text-es-text-dark">
            {card.uses.map((use, idx) => (
              <li key={idx}>{use}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Safety Tips */}
      {card.safetyTips && card.safetyTips.length > 0 && (
        <div>
          <h4 className="font-semibold text-es-text dark:text-es-text-dark">Safety Tips:</h4>
          <ul className="list-disc list-inside text-sm text-es-text dark:text-es-text-dark">
            {card.safetyTips.map((tip, idx) => (
              <li key={idx}>{tip}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Story */}
      {card.story && (
        <div>
          <h4 className="font-semibold text-es-text dark:text-es-text-dark">Story:</h4>
          <p className="text-sm text-es-text dark:text-es-text-dark">{card.story}</p>
        </div>
      )}

    </div>
  );
}
