import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ref, onValue } from "firebase/database";
import { db } from "../firebase/config";
import MagicCard from "../components/MagicCard";

export default function Objects() {
  const { objectName } = useParams(); // get object name from URL / chatbot
  const [fetchedObjects, setFetchedObjects] = useState(() => {
    const saved = localStorage.getItem("fetchedObjects");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    if (!objectName) return;

    const objRef = ref(db, `objects/${objectName.toLowerCase()}`);
    onValue(objRef, snapshot => {
      if (snapshot.exists()) {
        const newObj = snapshot.val();

        setFetchedObjects(prev => {
          const exists = prev.find(obj => obj.name === newObj.name);
          if (exists) return prev;

          const updated = [...prev, newObj];
          localStorage.setItem("fetchedObjects", JSON.stringify(updated));
          return updated;
        });
      }
    });
  }, [objectName]);

  // Callback to remove object from UI when unfavourited
  const handleUnfavourite = (removedCardName) => {
    setFetchedObjects(prev => {
      const updated = prev.filter(obj => obj.name !== removedCardName);
      localStorage.setItem("fetchedObjects", JSON.stringify(updated));
      return updated;
    });
  };

  if (fetchedObjects.length === 0) {
    return <p className="p-4 text-center">No objects fetched yet!</p>;
  }

  return (
    <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {fetchedObjects.map(obj => (
        <MagicCard
          key={obj.name}
          card={obj}
          type="objects"
          handleFavouriteChange={(removedCardName) => {
            if (removedCardName) handleUnfavourite(removedCardName);
          }}
        />
      ))}
    </div>
  );
}
