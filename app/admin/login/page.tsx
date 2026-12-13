 "use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../../../lib/supabase/client";

export default function AdminLogin() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const supabase = createClient();
    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email: String(form.get("email")),
      password: String(form.get("password")),
    });
    if (signInError) {
      setError(signInError.message);
      setLoading(false);
      return;
    }
    if (data.user?.email !== (process.env.NEXT_PUBLIC_ADMIN_EMAIL || "rahulkumardayscame@gmail.com")) {
      await supabase.auth.signOut();
      setError("This account is not authorized.");
      setLoading(false);
      return;
    }
    router.push("/admin/dashboard");
  }

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <div className="brand">RK</div>
        <h1>Admin access</h1>
        <p>Sign in to manage Rahul&apos;s portfolio.</p>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required placeholder="admin@example.com" />
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" required />
        {error && <p role="alert">{error}</p>}
        <button type="submit" disabled={loading}>{loading ? "Signing in..." : "Sign in securely"}</button>
      </form>
    </main>
  );
}
