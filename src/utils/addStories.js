/// src/utils/addStories.js
import { ref, set } from "firebase/database";
import { db } from "../firebase/config.js";

// 10 stories with key + data
export const storiesData = [
  {
    key: "ball_story",
    data: {
      title: "The Traveling Ball",
      story: [
        "Once upon a time, there was a little red ball.",
        "It wanted to see the world beyond the playground.",
        "It bounced over fences and rolled across streets.",
        "Along the way, it met children from different towns.",
        "They played together and shared laughter and joy.",
        "The ball realized that sharing made its journey special.",
        "Moral: Sharing and making friends brings happiness everywhere."
      ]
    }
  },
  {
    key: "cat_story",
    data: {
      title: "Curious Kitty",
      story: [
        "A small white cat was very curious about everything.",
        "It wandered into gardens, climbed trees, and explored houses.",
        "It saw butterflies, birds, and colorful flowers.",
        "Sometimes it got scared but learned to be brave.",
        "It made friends with other animals along the way.",
        "The kitty returned home with new experiences and joy.",
        "Moral: Curiosity helps us learn and grow, but be careful."
      ]
    }
  },
  {
    key: "tree_story",
    data: {
      title: "The Magical Tree",
      story: [
        "In a quiet garden, a tiny tree sprouted one morning.",
        "It grew faster than anyone had ever seen.",
        "Its branches reached the clouds, full of leaves and flowers.",
        "Birds and butterflies made it their home.",
        "Children loved to play under its shade every day.",
        "The tree whispered secrets of nature to anyone who listened.",
        "Moral: Nature is magical and should be respected and loved."
      ]
    }
  },
  {
    key: "rainbow_story",
    data: {
      title: "Rainbow Adventure",
      story: [
        "After the rain, a bright rainbow appeared in the sky.",
        "Two children decided to follow it to find the treasure.",
        "They jumped over puddles and laughed under the colorful arc.",
        "Along the way, they helped a bird caught in a net.",
        "Finally, they reached a field filled with flowers.",
        "The real treasure was the joy of helping and exploring.",
        "Moral: Kindness and adventure are the real treasures in life."
      ]
    }
  },
  {
    key: "butterfly_story",
    data: {
      title: "The Brave Butterfly",
      story: [
        "A small caterpillar dreamed of flying high in the sky.",
        "It ate leaves carefully and waited patiently for its wings.",
        "One day, it transformed into a colorful butterfly.",
        "It fluttered above gardens and flowers.",
        "Sometimes winds tried to push it down, but it kept flying.",
        "It inspired other butterflies to be brave.",
        "Moral: Patience and courage help us achieve our dreams."
      ]
    }
  },
  {
    key: "pencil_story",
    data: {
      title: "The Magic Pencil",
      story: [
        "A magical pencil lived on a desk in a school.",
        "It could draw anything that came to mind.",
        "One day, it drew a castle that became real.",
        "Children explored the castle and had fun adventures.",
        "The pencil taught them creativity and imagination.",
        "They realized ideas can come alive if you believe.",
        "Moral: Imagination and creativity make the world magical."
      ]
    }
  },
  {
    key: "cup_story",
    data: {
      title: "The Helpful Cup",
      story: [
        "A little cup wanted to help children stay hydrated.",
        "It filled itself with fresh water every morning.",
        "Children drank from it before school and after playtime.",
        "One day, it magically poured lemonade for a picnic.",
        "Everyone cheered and thanked the little cup for helping.",
        "It became their favorite companion for every meal.",
        "Moral: Helping others makes you important and loved."
      ]
    }
  },
  {
    key: "star_story",
    data: {
      title: "The Wishing Star",
      story: [
        "At night, a small star twinkled brighter than the others.",
        "Children made wishes upon it every evening.",
        "The star listened carefully to each wish.",
        "It encouraged children to be kind and brave.",
        "One wish helped a lost puppy find its home.",
        "The star felt happy seeing smiles on everyone’s faces.",
        "Moral: Wishes and kindness together make the world brighter."
      ]
    }
  },
  {
    key: "moon_story",
    data: {
      title: "The Singing Moon",
      story: [
        "Every night, the moon sang a soft lullaby to children.",
        "Its light made the playground glow gently.",
        "Kids listened and felt calm and safe.",
        "One night, it guided a lost kitten back home.",
        "The moon’s song reached everyone in the town.",
        "Children promised to care for animals and nature.",
        "Moral: Small acts of care and guidance make a big difference."
      ]
    }
  },
  {
    key: "cloud_story",
    data: {
      title: "The Shape Cloud",
      story: [
        "Clouds in the sky loved to play and change shapes.",
        "One cloud turned into a dragon, another into a castle.",
        "Children watched and laughed from below.",
        "The clouds taught them to imagine and dream.",
        "Sometimes they poured gentle rain to water the flowers.",
        "All kids learned the joy of nature’s magic.",
        "Moral: Imagination and observation make life colorful and fun."
      ]
    }
  }
];

// Function to push all stories to Firebase
export const addStoriesToFirebase = async () => {
  try {
    for (let story of storiesData) {
      await set(ref(db, `stories/${story.key}`), story.data);
    }
    console.log("✅ 10 stories added successfully!");
  } catch (error) {
    console.error("❌ Error adding stories:", error);
  }
};
