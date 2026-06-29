import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

function LoginPage() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Authentication logic to be implemented.
  };

  return (
    <MainLayout>
      <section className="flex min-h-[calc(100vh-65px)] items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Welcome back
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Sign in to continue connecting moments.
            </p>
          </div>

          <Card>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
              <Input
                label="Email or Phone Number"
                name="identifier"
                type="text"
                autoComplete="username"
                placeholder="you@zevora.com"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required
              />

              <div>
                <Input
                  label="Password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <div className="mt-2 text-right">
                  <Link
                    to="/forgot-password"
                    className="text-sm font-medium text-blue-600 transition-colors hover:text-blue-700"
                  >
                    Forgot Password?
                  </Link>
                </div>
              </div>

              <Button type="submit" variant="primary" size="lg" fullWidth>
                Sign In
              </Button>
            </form>
          </Card>

          <p className="mt-6 text-center text-sm text-slate-600">
            Don&apos;t have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-blue-600 transition-colors hover:text-blue-700"
            >
              Register
            </Link>
          </p>
        </div>
      </section>
    </MainLayout>
  );
}

export default LoginPage;
