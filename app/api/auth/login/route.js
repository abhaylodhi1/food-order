import { db } from "../../../lib/db";     // ✅ FIXED IMPORT
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req) {
  const { email, password } = await req.json();

  // Debug
  console.log("Login email:", email);
  console.log("Login password:", password);

  const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
  const user = rows[0];

  console.log("User from DB:", user);

  if (!user) {
    return Response.json({ error: "User not found" }, { status: 404 });
  }

  const valid = await bcrypt.compare(password, user.password);

  console.log("Password valid?", valid);

  if (!valid) {
    return Response.json({ error: "Invalid password" }, { status: 401 });
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  const response = Response.json({ message: "Login successful" });
  response.headers.set(
    "Set-Cookie",
    `token=${token}; Path=/; HttpOnly; Max-Age=604800`
  );

  return response;
}
