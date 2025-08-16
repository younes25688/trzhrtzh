
"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { loginSchema } from "@/lib/schemas";

export async function login(values: z.infer<typeof loginSchema>) {
  // This is a mock authentication. In a real app, you'd validate credentials.
  const parsedCredentials = loginSchema.safeParse(values);

  if (parsedCredentials.success) {
    console.log("Mock login successful for:", parsedCredentials.data.email);
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    redirect("/dashboard");
  } else {
    // This part is for type safety, validation is handled on the client.
    return {
      error: "Invalid credentials",
    };
  }
}
