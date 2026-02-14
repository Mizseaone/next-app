import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function proxy(request) {
  //削除 console.log(proxy);
  //トークンを取得する処理
  const token = "eyJhbGciOiJIUzI1NiJ9.eyJlbWFpbCI6InRlc3R1c2VyY3JlYXRlQGdtYWlsLmNvbSIsImV4cCI6MTc3MDkxMjk0OH0.mXH6pYnJCKuhaxcVXnL480CM_unBnZuNgJxZ0xJEH6Y"
    
    //request.Headers.get("Authorization")?.split(" ")[1];
  // トークンが無い場合の処理
  if (!token) {
    return NextResponse.json({ message: "トークンがありません" });
  }
  try {
    //トークンが正しい場合の処理
    const secretKey = new TextEncoder().encode("next-market-app-book");
    const decodedJwt = await jwtVerify(token, secretKey);
    //console.log("decodeJwt: ", decodedJwt);
    return NextResponse.next();
  } catch {
    //トークンが正しくない場合の処理
    return NextResponse.json({ message: "トークンが正しくないので、ログインしてください" });
  }
}

//ユーザーのログイン状態を判定する機能の必要なファイルのみに適用
export const config = {
  matcher: [
    "/api/item/create",
    "/api/item/update/:path*",
    "/api/item/delete/:path*"
  ],
}