import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom"
import { ArrowRight, Code2 } from "lucide-react";
import { Alert, Button, Card, Field } from "../components/ui";

export const Login = () => {
  
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async(e) => {
    e.preventDefault();
    try {
      const response = await api.post(
        "/auth/login",
        {
          email,
          password
        }
      );

      setError("");

      if (response.data.success) {
        localStorage.setItem("token", response.data.token);
        navigate("/");
      }

    } catch (error) {
      setError(error.response?.data?.message || "Login failed");
    }
   
  };

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_420px] md:items-center">
      <div>
        <p className="text-xs font-extrabold uppercase tracking-[.08em] text-[#0a66c2]">Welcome back</p>
        <h1 className="mt-3 text-5xl font-black leading-none text-white max-sm:text-4xl">
          Your developer network, minus the noise.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-slate-500">
          Follow builders, share projects, and keep your profile ready for real opportunities.
        </p>
      </div>

      <Card className="p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[linear-gradient(135deg,#0a66c2_0%,#833ab4_58%,#f77737_100%)] text-white">
            <Code2 size={20} />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-white">Sign in</h2>
            <p className="text-sm text-slate-500">Continue to DevConnect</p>
          </div>
        </div>

        {error && <Alert>{error}</Alert>}

        <form onSubmit={handleSubmit} className="mt-5 grid gap-4">
          <Field label="Email">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
            />
          </Field>

          <Field label="Password">
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
            />
          </Field>

          <Button type="submit" size="lg" className="w-full">
            Login <ArrowRight size={17} />
          </Button>
        </form>

        <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-5 text-sm">
          <span className="text-slate-500">New here?</span>
          <Button type="button" variant="secondary" size="sm" onClick={() => navigate("/register")}>
            Create account
          </Button>
        </div>
      </Card>
    </div>
  );
};
