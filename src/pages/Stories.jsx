import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import MagicCard from "../components/MagicCard";
import { ref, onValue } from "firebase/database";
import { db } from "../firebase/config";

export default function Stories() {
  const { storyTitle } = useParams();
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const storyRef = ref(db, "stories");

    const unsubscribe = onValue(
      storyRef,
      (snapshot) => {
        if (snapshot.exists()) {
          setStories(Object.values(snapshot.val()));
          setError("");
        } else {
          setStories([]);
          setError("No stories in database. Run: npm run push");
        }
        setLoading(false);
      },
      (err) => {
        console.error("Error loading stories:", err);
        setError("Could not load stories. Check internet and Firebase rules.");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const displayedStories = storyTitle
    ? stories.filter(
        (s) => s.title.toLowerCase().trim() === storyTitle.toLowerCase().trim()
      )
    : stories;

  if (loading) {
    return <p className="p-4 text-center">Loading stories...</p>;
  }

  if (error) {
    return <p className="p-4 text-center text-red-500">{error}</p>;
  }

  if (displayedStories.length === 0) {
    return (
      <p className="p-4 text-center">
        {storyTitle ? `Story "${storyTitle}" not found.` : "No stories found."}
      </p>
    );
  }

  return (
    <div className="p-4 flex flex-col gap-4">
      <h1 className="text-3xl font-bold heading text-rainbow-purple">Stories</h1>
      {displayedStories.map((story) => (
        <MagicCard key={story.title} card={story} type="stories" />
      ))}
    </div>
  );
}
