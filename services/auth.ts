import connectDB from "@/lib/db";
import { EmailTakenError } from "@/lib/error";
import User from "@/models/user";
import bcrypt from "bcryptjs";

export async function registerUser(data: {
  name: string;
  email: string;
  password: string;
}) {
  await connectDB();
  const user = await User.findOne({ email: data.email });

  if (user) {
    throw new EmailTakenError();
  }

  const hashedPassword = await bcrypt.hash(data.password, 12);

  const newUser = await User.create({
    name: data.name,
    email: data.email,
    password: hashedPassword,
  });

  return {
    id: newUser._id.toString(),
    name: newUser.name,
    email: newUser.email,
    role: newUser.role,
  };
}
