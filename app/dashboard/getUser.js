"use server";

import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

export async function getUser() {
  try {
    const cookieStore = await cookies(); 
    const token = cookieStore.get("token")?.value;

    if (!token) return null;

    const user = jwt.verify(token, process.env.JWT_SECRET);
    return user;
  } catch (err) {
    console.error("getUser error:", err);
    return null;
  }
}
