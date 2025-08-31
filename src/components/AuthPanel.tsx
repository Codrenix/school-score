import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { login } from "@/lib/api";

interface Props {
  onLoggedIn: (payload: { token: string; user: { id: string; name: string; role: string } }) => void;
}

export default function AuthPanel({ onLoggedIn }: Props) {
  const [email, setEmail] = useState("teacher@example.com");
  const [password, setPassword] = useState("password123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLogin() {
    setLoading(true); setError(null);
    try {
      const data = await login(email, password);
      localStorage.setItem('auth', JSON.stringify(data));
      onLoggedIn(data);
    } catch (e: any) {
      setError(e.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-4 border rounded-2xl space-y-2 max-w-sm">
      <div className="font-semibold">Demo Login</div>
      <Input value={email} onChange={e => setEmail(e.target.value)} placeholder="email" />
      <Input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="password" />
      {error && <div className="text-red-600 text-sm">{error}</div>}
      <Button onClick={handleLogin} disabled={loading}>{loading ? "..." : "Login"}</Button>
      <div className="text-xs text-muted-foreground">Use teacher@example.com / password123 (after running seed)</div>
    </div>
  );
}
