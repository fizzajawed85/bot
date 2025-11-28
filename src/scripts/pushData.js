// src/scripts/pushData.js
import { addObjectsToFirebase, objectsData } from "../utils/addObjects.js";
import { addStoriesToFirebase, storiesData } from "../utils/addStories.js";

const pushData = async () => {
  console.log("🚀 Starting to push data to Firebase...");

  try {
    // Push objects
    console.log("➡️ Pushing objects...");
    await addObjectsToFirebase();
    console.log(`✅ ${objectsData.length} objects pushed successfully!`);

    // Push stories
    console.log("➡️ Pushing stories...");
    await addStoriesToFirebase();
    console.log(`✅ ${storiesData.length} stories pushed successfully!`);

    console.log("🎉 All data pushed successfully!");
  } catch (error) {
    console.error("❌ Error pushing data:", error);
  }
};

// Run the push
pushData();
