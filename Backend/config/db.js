import mongoose from "mongoose";

const removeLegacySkillIndexes = async (connection) => {
  try {
    const skillsCollection = connection.connection.db.collection("skills");
    const indexes = await skillsCollection.indexes();
    const legacyUniqueIndex = indexes.find(
      (index) => index.name === "owner_1_slug_1" && index.unique,
    );

    if (legacyUniqueIndex) {
      await skillsCollection.dropIndex("owner_1_slug_1");
      console.log("Dropped legacy skills unique index: owner_1_slug_1");
    }
  } catch (error) {
    console.warn("Skipping legacy skills index cleanup:", error.message);
  }
};

const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error("MONGODB_URI is not configured.");
  }

  const connection = await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 5000,
  });

  await removeLegacySkillIndexes(connection);

  console.log(`MongoDB connected: ${connection.connection.host}`);
};

export default connectDB;
