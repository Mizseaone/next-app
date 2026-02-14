import { NextResponse } from "next/server";
import connectDB from "../../../../utils/database";
import { ItemModel } from "../../../../utils/schemaModels";

export async function PUT(request, context) {
  const reqBody = await request.json();
  const { id } = await context.params;
  try {
    await connectDB();
    // アイテム作成者と同じメールアドレスの含まれたトークンを持つ人のみアイテムの修正が可能にする処理
    const singleItem = await ItemModel.findById(id)
    if (singleItem.email === reqBody.email) {
      await ItemModel.updateOne({ _id: id }, reqBody);
      return NextResponse.json({
      message: "アイテム編集に成功しました"
      })
    } else {
      return NextResponse.json({
        message: "他の人が作成したアイテムです"
      })
    }
  } catch {
    return NextResponse.json({
      message: "アイテム編集に失敗しました"
    })
  }
}