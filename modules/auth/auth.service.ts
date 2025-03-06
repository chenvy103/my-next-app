import { User } from "@prisma/client";
import { verifyPassword } from "@/utils/auth";
import { SigninUser } from "./dtos/signin-user.dto";
import userRepository from "../user/user.repository";

// ----------------------------------------------------------------------

async function authenticate({ email, password }: SigninUser): Promise<User | null> {
  // Check if user exists
  const user = await userRepository.getUserByEmail(email, true);

  if (user) {
    const passwordsMatch = await verifyPassword(password, user.password);
    if (passwordsMatch) return user;
  }

  console.log('Invalid credentials');
  return null;
}

// ----------------------------------------------------------------------

const authService = {
  authenticate,
}

export default authService;