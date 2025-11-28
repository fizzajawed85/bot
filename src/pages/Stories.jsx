import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import MagicCard from "../components/MagicCard";
import { ref, get } from "firebase/database";
import { db } from "../firebase/config";

export default function Stories() {
  const { storyTitle } = useParams();
  const [fetchedStories, setFetchedStories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load stored stories from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("fetchedStories");
    if (stored) setFetchedStories(JSON.parse(stored));
  }, []);

  // Fetch new story if storyTitle exists
  useEffect(() => {
    if (!storyTitle) return;

    const fetchStory = async () => {
      setLoading(true);
      try {
        const snapshot = await get(ref(db, "stories"));
        if (snapshot.exists()) {
          const allStories = Object.values(snapshot.val());
          const matchedStory = allStories.find(
            s => s.title.toLowerCase().trim() === storyTitle.toLowerCase().trim()
          );

          if (matchedStory) {
            // Check if already exists
            const exists = fetchedStories.find(s => s.title === matchedStory.title);
            if (!exists) {
              const newStories = [...fetchedStories, matchedStory];
              setFetchedStories(newStories);
              localStorage.setItem("fetchedStories", JSON.stringify(newStories));
            }
          }
        }
      } catch (err) {
        console.error("Error fetching story:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStory();
  }, [storyTitle, fetchedStories]);

  if (loading && fetchedStories.length === 0)
    return <p className="p-4 text-center">Loading story...</p>;
  if (fetchedStories.length === 0)
    return <p className="p-4 text-center">No story fetched yet!</p>;

  return (
    <div className="p-4 flex flex-col gap-4">
      {fetchedStories.map(story => (
        <MagicCard key={story.title} card={story} type="stories" />
      ))}
    </div>
  );
}
