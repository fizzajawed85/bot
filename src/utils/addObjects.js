// src/utils/addObjects.js
import { ref, set } from "firebase/database";
import { db } from "../firebase/config.js";

// 20 objects with key + data
export const objectsData = [
  {
    key: "ball",
    data: {
      name: "Ball",
      category: "Toy",
      funFacts: ["Balls can bounce", "Used in many sports", "Come in many colors"],
      drawingSteps: ["Draw a circle", "Color it", "Add shadow"],
      uses: ["Play", "Sports", "Exercise"],
      safetyTips: ["Don't throw at face", "Use soft balls for kids"],
      story: "A little ball wanted to travel the world and make friends."
    }
  },
  {
    key: "cat",
    data: {
      name: "Cat",
      category: "Animal",
      funFacts: ["Cats sleep a lot", "Cats purr when happy", "Cats like to climb"],
      drawingSteps: ["Draw head oval", "Add ears and tail", "Color it"],
      uses: ["Pet", "Companion"],
      safetyTips: ["Be gentle with cats", "Wash hands after playing"],
      story: "A little cat explored the garden and met butterflies."
    }
  },
  {
    key: "dog",
    data: {
      name: "Dog",
      category: "Animal",
      funFacts: ["Dogs can smell very well", "Dogs wag their tail when happy", "Dogs love treats"],
      drawingSteps: ["Draw head oval", "Add ears and tail", "Color it"],
      uses: ["Pet", "Companion"],
      safetyTips: ["Don't pull tail", "Feed properly"],
      story: "A playful dog ran around chasing its shadow."
    }
  },
  {
    key: "tree",
    data: {
      name: "Tree",
      category: "Nature",
      funFacts: ["Trees give oxygen", "Trees can live hundreds of years", "Leaves change color in autumn"],
      drawingSteps: ["Draw trunk", "Draw leaves", "Color it green"],
      uses: ["Shade", "Wood", "Fruits"],
      safetyTips: ["Don't climb high alone", "Avoid touching thorns"],
      story: "A magical tree grew overnight in the garden."
    }
  },
  {
    key: "rainbow",
    data: {
      name: "Rainbow",
      category: "Nature",
      funFacts: ["Rainbows have 7 colors", "Appear after rain", "Never the same twice"],
      drawingSteps: ["Draw an arc", "Color 7 stripes", "Add clouds"],
      uses: ["Beauty", "Learning colors"],
      safetyTips: ["Look safely, don’t stare at sun"],
      story: "A rainbow appeared and colors danced in the sky."
    }
  },
  {
    key: "butterfly",
    data: {
      name: "Butterfly",
      category: "Animal",
      funFacts: ["Butterflies drink nectar", "They have colorful wings", "They start as caterpillars"],
      drawingSteps: ["Draw wings", "Draw body", "Color wings colorful"],
      uses: ["Pollination", "Decoration"],
      safetyTips: ["Don't touch too hard", "Observe gently"],
      story: "A butterfly learned to fly across the garden."
    }
  },
  {
    key: "pencil",
    data: {
      name: "Pencil",
      category: "School Supply",
      funFacts: ["Used for writing", "Comes in many colors", "Sharpen when dull"],
      drawingSteps: ["Draw rectangle", "Add tip", "Color it"],
      uses: ["Write", "Draw", "Sketch"],
      safetyTips: ["Don't poke eyes", "Sharpen carefully"],
      story: "A magical pencil drew shapes that came alive."
    }
  },
  {
    key: "cup",
    data: {
      name: "Cup",
      category: "Household",
      funFacts: ["Used for drinking", "Comes in different sizes", "Can be plastic or glass"],
      drawingSteps: ["Draw cylinder", "Add handle", "Color it"],
      uses: ["Drink water", "Juice", "Milk"],
      safetyTips: ["Handle carefully", "Don’t drink hot liquid alone"],
      story: "A cup full of magic tea gave energy to kids."
    }
  },
  {
    key: "star",
    data: {
      name: "Star",
      category: "Nature",
      funFacts: ["Stars shine at night", "Many stars in sky", "Stars are suns far away"],
      drawingSteps: ["Draw 5-point star", "Color yellow", "Add sparkle"],
      uses: ["Decoration", "Learning"],
      safetyTips: ["Look safely", "Use imagination"],
      story: "A little star fell and made a wish come true."
    }
  },
  {
    key: "moon",
    data: {
      name: "Moon",
      category: "Nature",
      funFacts: ["Moon orbits Earth", "Shows phases", "Reflects sunlight"],
      drawingSteps: ["Draw circle", "Add craters", "Color gray or white"],
      uses: ["Night light", "Learning phases"],
      safetyTips: ["Observe safely", "Use telescope"],
      story: "The moon sang a lullaby to all the children."
    }
  },
  {
    key: "flower",
    data: {
      name: "Flower",
      category: "Nature",
      funFacts: ["Flowers smell nice", "Come in many colors", "Attract bees"],
      drawingSteps: ["Draw petals", "Draw stem", "Color colorful"],
      uses: ["Decoration", "Gifts"],
      safetyTips: ["Don't eat unknown flowers", "Observe gently"],
      story: "A little flower bloomed magically in the morning."
    }
  },
  {
    key: "kite",
    data: {
      name: "Kite",
      category: "Toy",
      funFacts: ["Flies in sky", "Needs wind", "Comes in many shapes"],
      drawingSteps: ["Draw diamond shape", "Add tail", "Color it"],
      uses: ["Play", "Fun activity"],
      safetyTips: ["Fly safely", "Avoid power lines"],
      story: "A colorful kite soared high above the playground."
    }
  },
  {
    key: "car",
    data: {
      name: "Car",
      category: "Vehicle",
      funFacts: ["Cars have wheels", "Can be electric or fuel", "Many colors and shapes"],
      drawingSteps: ["Draw rectangle", "Add wheels", "Color it"],
      uses: ["Travel", "Fun rides"],
      safetyTips: ["Wear seatbelt", "Follow road rules"],
      story: "A little red car raced through the streets happily."
    }
  },
  {
    key: "train",
    data: {
      name: "Train",
      category: "Vehicle",
      funFacts: ["Trains run on tracks", "Carry passengers and goods", "Come in many colors"],
      drawingSteps: ["Draw carriages", "Add wheels", "Color it"],
      uses: ["Travel", "Transport"],
      safetyTips: ["Stand behind line", "Hold handrail"],
      story: "A train traveled through magical forests full of animals."
    }
  },
  {
    key: "house",
    data: {
      name: "House",
      category: "Building",
      funFacts: ["Houses keep us safe", "Many shapes and sizes", "Can have gardens"],
      drawingSteps: ["Draw square", "Add roof", "Add windows", "Color it"],
      uses: ["Living", "Shelter"],
      safetyTips: ["Stay safe inside", "Lock doors"],
      story: "A tiny house in the woods was full of surprises."
    }
  },
  {
    key: "icecream",
    data: {
      name: "Ice Cream",
      category: "Food",
      funFacts: ["Comes in many flavors", "Melts in sun", "Kids love it"],
      drawingSteps: ["Draw cone", "Add scoop", "Color it"],
      uses: ["Eat", "Treat"],
      safetyTips: ["Eat slowly", "Don’t eat too much"],
      story: "A magical ice cream cone made everyone smile."
    }
  },
  {
    key: "book",
    data: {
      name: "Book",
      category: "School Supply",
      funFacts: ["Books have stories", "Comes in many colors", "Can be fiction or non-fiction"],
      drawingSteps: ["Draw rectangle", "Add lines", "Color cover"],
      uses: ["Read", "Learn"],
      safetyTips: ["Handle carefully", "Don’t tear pages"],
      story: "A magic book opened to reveal flying letters."
    }
  },
  {
    key: "cupcake",
    data: {
      name: "Cupcake",
      category: "Food",
      funFacts: ["Small cakes", "Decorated with icing", "Kids love colorful ones"],
      drawingSteps: ["Draw circle", "Add icing", "Color it"],
      uses: ["Eat", "Treat"],
      safetyTips: ["Eat carefully", "Allergy check"],
      story: "A little cupcake jumped off the tray and ran away playfully."
    }
  },
  {
    key: "sun",
    data: {
      name: "Sun",
      category: "Nature",
      funFacts: ["Gives light and warmth", "Center of solar system", "Helps plants grow"],
      drawingSteps: ["Draw circle", "Add rays", "Color yellow"],
      uses: ["Sunlight", "Learning"],
      safetyTips: ["Never look directly", "Use sunglasses"],
      story: "The sun smiled and warmed the playground with golden rays."
    }
  },
  {
    key: "cloud",
    data: {
      name: "Cloud",
      category: "Nature",
      funFacts: ["Clouds float in sky", "Can bring rain", "Come in different shapes"],
      drawingSteps: ["Draw fluffy shapes", "Color white or gray", "Add sky background"],
      uses: ["Weather", "Learning shapes"],
      safetyTips: ["Observe safely", "Don’t touch"],
      story: "Clouds formed shapes of animals and toys over the park."
    }
  }
];

// Function to push all objects to Firebase
export const addObjectsToFirebase = async () => {
  try {
    for (let obj of objectsData) {
      await set(ref(db, `objects/${obj.key}`), obj.data);
    }
    console.log("✅ 20 objects added successfully!");
  } catch (error) {
    console.error("❌ Error adding objects:", error);
  }
};
