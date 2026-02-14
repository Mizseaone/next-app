import { NextResponse } from "next/server";
import connectDB from "../../../utils/database";
import { UserModel } from "../../../utils/schemaModels";

export async function POST(request) {
  const reqBody = await request.json();

  try {
    await connectDB();
    await UserModel.create(reqBody);
    return NextResponse.json({
      message: "ユーザー登録に成功しました"
    });
  } catch {
    return NextResponse.json({
      message: "ユーザー登録に失敗しました"
    });
  }
}