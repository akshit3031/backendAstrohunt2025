import mongoose from "mongoose";
import dotenv from "dotenv";

import Level from "./Model/Level.js";
import Question from "./Model/Question.js";
import GameDetails from "./Model/GameDetails.js";

dotenv.config();

const MONGODB_URL = process.env.MONGODB_URL;

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URL);
    console.log("MongoDB Connected");

    // clear old data
    await Level.deleteMany();
    await Question.deleteMany();
    await GameDetails.deleteMany();

    console.log("Old data cleared");

    // create levels
    const level1 = await Level.create({
      level: 1,
      name: "Level 1"
    });

    const level2 = await Level.create({
      level: 2,
      name: "Level 2"
    });

    const level3 = await Level.create({
      level: 3,
      name: "Level 3"
    });

    console.log("Levels created");

    const createdBy = new mongoose.Types.ObjectId("69b2a982e8a0c98f89b91895");

    // create questions
    await Question.create([
      {
        level: level1._id,
        title: "The Red Planet",
        description: "Which planet in our solar system is known as the Red Planet?",
        hints: [
          { text: "Named after the Roman god of war", unlockTime: 5 },
          { text: "Fourth planet from the Sun", unlockTime: 10 }
        ],
        correctCode: "MARS",
        createdBy
      },

      {
        level: level2._id,
        title: "Father of Computers",
        description: "Who is considered the father of computers?",
        hints: [
          { text: "Invented Analytical Engine", unlockTime: 5 },
          { text: "First name Charles", unlockTime: 10 }
        ],
        correctCode: "BABBAGE",
        createdBy
      },

      {
        level: level3._id,
        title: "Binary Brain",
        description: "What is the decimal value of binary 101?",
        hints: [
          { text: "Binary base 2", unlockTime: 5 },
          { text: "4 + 1", unlockTime: 10 }
        ],
        correctCode: "5",
        createdBy
      }
    ]);

    console.log("Questions created");

    // create game details
    await GameDetails.create({
      hasGameStarted: false,
      gameStartTime: null,
      gameEndTime: null,
      hasGameFinished: false,
      finishedTeams: [],
      leaderboard: []
    });

    console.log("GameDetails created");

    console.log("Database seeded successfully 🎉");

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedDatabase();