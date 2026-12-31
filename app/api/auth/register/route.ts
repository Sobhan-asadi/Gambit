import { EmailTakenError } from "@/lib/error";
import { registerSchema } from "@/lib/validations/auth";
import { registerUser } from "@/services/auth";

export async function POST(request: Request) {
  const data = await request.json();

  const validationResult = registerSchema.safeParse({
    name: data.name,
    email: data.email,
    password: data.password,
    confirmPassword: data.confirmPassword,
  });

  if (!validationResult.success) {
    return Response.json(
      { status: "error", errors: validationResult.error.issues },
      { status: 400 },
    );
  }

  try {
    const registeredUser = await registerUser(validationResult.data);

    return Response.json(
      { status: "success", user: registeredUser },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof EmailTakenError) {
      console.error(error.message);

      return Response.json(
        { status: "error", message: error.message },
        { status: 409 },
      );
    } else {
      console.error("An unknown error occurred", error);
    }

    return Response.json(
      { status: "error", message: "Registration failed" },
      { status: 500 },
    );
  }
}
