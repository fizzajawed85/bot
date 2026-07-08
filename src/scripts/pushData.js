// src/scripts/pushData.js
import { addObjectsToFirebase, objectsData } from "../utils/addObjects.js";
import { addStoriesToFirebase, storiesData } from "../utils/addStories.js";

const pushData = async () => {
  console.log("🚀 Starting to push data to Firebase...");

  try {
    console.log("➡️ Pushing objects...");
    await addObjectsToFirebase();
    console.log(`✅ ${objectsData.length} objects pushed successfully!`);

    console.log("➡️ Pushing stories...");
    await addStoriesToFirebase();
    console.log(`✅ ${storiesData.length} stories pushed successfully!`);

    console.log("🎉 All data pushed successfully!");
  } catch (error) {
    console.error("❌ Error pushing data:", error.message || error);
    console.error("\n👉 Fix: Firebase Console → Realtime Database → Rules");
    console.error("   Copy rules from database.rules.json and click Publish");
    process.exit(1);
  }
};

pushData();
