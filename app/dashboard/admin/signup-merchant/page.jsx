"use client";

import { useState } from "react";

export default function SignupMerchant() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSignup() {
    await fetch("/api/auth/signup", {
      method: "POST",
      body: JSON.stringify({
        name,
        email,
        password,
        role: "MERCHANT",
      }),
    });

    alert("Merchant Created Successfully");
  }

  return (
    <div className="p-10 max-w-md mx-auto">
      <h1 className="text-3xl mb-6 font-bold">Create Merchant</h1>

      <input className="border p-2 w-full mb-3" placeholder="Name" onChange={(e)=>setName(e.target.value)} />
      <input className="border p-2 w-full mb-3" placeholder="Email" onChange={(e)=>setEmail(e.target.value)} />
      <input className="border p-2 w-full mb-3" type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)} />

      <button
        className="bg-blue-600 text-white px-4 py-2 rounded"
        onClick={handleSignup}
      >
        Create Merchant
      </button>
    </div>
  );
}
