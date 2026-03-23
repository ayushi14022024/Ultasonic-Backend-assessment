import { MongoClient } from "mongodb";

const uri = "mongodb://localhost:27017/ultra";
const client = new MongoClient(uri);

export const connectDB = async () => {
  if (!client.topology?.isConnected()) {
    await client.connect();
  }
  return client.db("lambdaDB");
};