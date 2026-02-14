import { NextResponse } from "next/server";
import connectDB from "../../../utils/database";
import { UserModel } from "../../../utils/schemaModels";
import { SignJWT } from "jose";

export async function POST(request) {
  const reqBody = await request.json();
  try {
    await connectDB();
    const saveUserData = await UserModel.findOne({ email: reqBody.email });
    // console.log(saveUserData);
    // ユーザーデーターの有無
    if (saveUserData) {
      // ユーザーデータがある場合
      if (reqBody.password === saveUserData.password) {
        // パスワードが正しい場合
        
        // シークレットキー生成
        const secretKey = new TextEncoder().encode("next-market-app-book");

        // 追記 ペイロード
        const payload = {
            email: reqBody.email
        }
        
        // 追記 トークンを発行する
        const token = await new SignJWT(payload)
          .setProtectedHeader({ alg: "HS256" })
          .setExpirationTime("1d")
          .sign(secretKey)
        console.log(token); // 検証用

        return NextResponse.json({ message: "ログインに成功しました", token: token }); // 検証用 token: token
      } else {
        // パスワードが間違っている場合
        return NextResponse.json({ message: "ログインに失敗しました: パスワードが間違っています" });
      }

    } else {
      // ユーザーデータが無い場合
      return NextResponse.json({ message: "ログインに失敗しました: ユーザー登録をしてください" })
    }
  } catch {
    return NextResponse.json({ message: "ログインに失敗しました" });
  }
}