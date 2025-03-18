import bcrypt from "bcryptjs";
import { SYSTEM_ROLE } from "@/constants/app";

// ----------------------------------------------------------------------

export async function hashPassword(password: string): Promise<string> {
  const saltRounds = 10;
  return await bcrypt.hash(password, saltRounds);
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return await bcrypt.compare(password, hashedPassword);
}

// ----------------------------------------------------------------------

export function getSystemRole(isAdmin?: boolean) {
  switch (isAdmin) {
    case true:
      return SYSTEM_ROLE.administrator;
    case false:
      return SYSTEM_ROLE.member;
    default:
      return SYSTEM_ROLE.guest;
  }
}
