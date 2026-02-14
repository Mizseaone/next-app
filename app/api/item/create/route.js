import { NextResponse } from "next/server";
import connectDB from "../../../utils/database"; //DB接続
import { ItemModel } from "../../../utils/schemaModels";

export async function POST(request) {
  const reqBody = await request.json();
  // console.log(reqBody);

  try{
    //console.log(await request.json());
    await connectDB(); // DB接続
    await ItemModel.create(reqBody); //DBへ書き込み
    return NextResponse.json({ message: "アイテム作成が成功しました" });
  }catch{
    return NextResponse.json({ message: "アイテム作成に失敗しました" });
  }    
}