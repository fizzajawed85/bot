import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ref, onValue } from "firebase/database";
import { db } from "../firebase/config";
import MagicCard from "../components/MagicCard";

export default function Objects() {
  const { objectName } = useParams();
  const [objects, setObjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const objRef = ref(db, "objects");

    const unsubscribe = onValue(
      objRef,
      (snapshot) => {
        if (snapshot.exists()) {
          setObjects(Object.values(snapshot.val()));
          setError("");
        } else {
          setObjects([]);
          setError("No objects in database. Run: npm run push");
        }
        setLoading(false);
      },
      (err) => {
        console.error("Error loading objects:", err);
        setError("Could not load objects. Check internet and Firebase rules.");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleUnfavourite = (removedCardName) => {
    setObjects((prev) => prev.filter((obj) => obj.name !== removedCardName));
  };

  const displayedObjects = objectName
    ? objects.filter((obj) => obj.name.toLowerCase() === objectName.toLowerCase())
    : objects;

  if (loading) {
    return <p className="p-4 text-center">Loading objects...</p>;
  }

  if (error) {
    return <p className="p-4 text-center text-red-500">{error}</p>;
  }

  if (displayedObjects.length === 0) {
    return (
      <p className="p-4 text-center">
        {objectName ? `Object "${objectName}" not found.` : "No objects found."}
      </p>
    );
  }

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold heading text-rainbow-purple mb-4">Objects</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {displayedObjects.map((obj) => (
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
    </div>
  );
}
