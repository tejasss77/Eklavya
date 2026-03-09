import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";

const port = Number(process.env.PORT) || 5001;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(port, () => {
      console.log(`SkillBridge backend listening on port ${port}`);
    });
  } catch (error) {
    console.error("Failed to start the server:", error.message);
    process.exit(1);
  }
};

process.on("unhandledRejection", (error) => {
  console.error("Unhandled rejection:", error.message);
  process.exit(1);
});

startServer();
