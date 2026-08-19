import dotenv from "dotenv";

dotenv.config();

export const envConfig = {
  port: process.env.PORT || 8080,
  // mongoUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/shipnow-api-85760",
  mongoUri: process.env.MONGODB_URI || "mongodb+srv://waltermaza:QxPx2pppfLqh0O1D@clusterkatagpt.paclbgy.mongodb.net/85760_BackendIII",
  nodeEnv: process.env.NODE_ENV || "development",
  isProd: process.env.NODE_ENV === "production"
};