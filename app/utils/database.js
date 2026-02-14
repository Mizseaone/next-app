// mongoose読み込み
import mongoose from "mongoose";

const connectDB = async() => {
  // 接続が成功した場合の処理
  try {
    await mongoose.connect("mongodb+srv://kariblue_db_user:testuser320@cluster0.bapkl7v.mongodb.net/nextAppDataBase?appName=Cluster0")
    console.log("Success: Connected to MongoDB")
  } catch (error) {
    // 接続が失敗した場合の処理
    console.log("Failure: Unconnected to MongoDB");
    throw new Error();
  }
}
export default connectDB;