import connectDB from "@/lib/db";
import { registerSchema } from "@/lib/validations/auth";
import { connection } from "next/server";

export async function GET() {
  await connection();
  try {
    await connectDB();

    const result = registerSchema.safeParse({
      name: "  ab  ",
      email: "  ALI@gmail.com ",
      password: "12345678",
      confirmPassword: "1234",
    });
    console.log(result.error?.issues);

    return Response.json({ status: "ok" }, { status: 200 });
  } catch (err) {
    console.error(err);
    return Response.json({ status: "error" }, { status: 503 });
  }
}
