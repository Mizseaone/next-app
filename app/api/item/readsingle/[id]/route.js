import { NextResponse } from "next/server";
import connectDB from "../../../../utils/database";
import { ItemModel } from "../../../../utils/schemaModels";

export async function GET(request, context) {
  const { id } = await context.params;
  console.log("id:", id);
  try {
    await connectDB();
    const singleItem = await ItemModel.findById(id);
    return NextResponse.json({ message: "アイテム読み込み成功(シングル)", singleItem: singleItem })
  } catch {
    return NextResponse.json({message: "アイテム読み込み失敗(シングル)"})
  }
}