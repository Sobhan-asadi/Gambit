import connectDB from "@/lib/db";
import { connection } from "next/server";

export async function GET() {
  await connection();
  try {
    await connectDB();

    return Response.json({ status: "ok" }, { status: 200 });
  } catch (err) {
    console.error(err);
    return Response.json({ status: "error" }, { status: 503 });
  }
}
