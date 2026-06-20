import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export function useLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    if (!email || !password) { setError("Please fill in all fields"); return; }
    setLoading(true); setError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) { setError(error.message); setLoading(false); return; }
    router.push("/");
  };

  return { email, setEmail, password, setPassword, loading, error, handleLogin };
}

export function useSignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSignup = async () => {
  const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const USERNAME_REGEX = /^[a-zA-Z0-9_]{3,20}$/;

  if (!email || !password || !username) { setError("Please fill in all fields"); return; }
  if (!USERNAME_REGEX.test(username)) { setError("Username must be 3-20 characters, letters, numbers, and underscores only"); return; }
  if (!EMAIL_REGEX.test(email)) { setError("Please enter a valid email address"); return; }
  if (password.length < 6) { setError("Password must be at least 6 characters"); return; }

  setLoading(true); setError("");
  const { data, error: signUpError } = await supabase.auth.signUp({ email, password });
  if (signUpError) { setError(signUpError.message); setLoading(false); return; }
  if (data.user) {
    const { error: profileError } = await supabase.from("profiles").insert({ id: data.user.id, username });
    if (profileError && !profileError.message.includes("duplicate")) {
      setError(profileError.message); setLoading(false); return;
    }
  }
  setSuccess(true);
  setLoading(false);
  setTimeout(() => router.push("/auth/login"), 3000);
};

  return { email, setEmail, password, setPassword, username, setUsername, loading, error, success, handleSignup };
}