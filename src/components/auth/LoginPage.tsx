import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import warehouseImage from "@/assets/warehouse-trucks.jpg";
import { useMutation } from "@tanstack/react-query";
import { login as apiLogin } from "@/lib/api/auth";

export const LoginPage = () => {
  const [credentials, setCredentials] = useState({
    username: "",
    password: ""
  });
  const [error, setError] = useState<string | null>(null);
  const { login: setAuth } = useAuth();

  const mutation = useMutation({
    mutationFn: apiLogin,
    onSuccess: (data) => {
      setAuth(credentials.username); // Pass username to global auth
    },
    onError: (err: any) => {
      setError(err?.response?.data?.message || "Login failed. Please try again.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    mutation.mutate(credentials);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side - Image */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <img
          src={warehouseImage}
          alt="Warehouse and trucks"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/20" />
      </div>

      {/* Right side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md space-y-8">
          {/* Logo */}
          <div className="text-center">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Kanaklytics
            </h1>
            <p className="mt-2 text-muted-foreground">
              Sign in to your account
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter your username, email, or mobile number"
                  value={credentials.username}
                  onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                  required
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={credentials.password}
                  onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                  required
                  className="mt-1"
                />
              </div>
            </div>


            {error && (
              <div className="text-red-500 text-sm text-center mb-2">{error}</div>
            )}
            <Button
              type="submit"
              className="w-full"
              disabled={mutation.isPending}
            >
              {mutation.isPending ? "Signing in..." : "Sign In"}
            </Button>

            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                Don't have an account?{" "}
                <a href="#" className="text-primary hover:text-primary/90 font-medium">
                  Create an account
                </a>
              </p>
            </div>
          </form>

          {/* Demo Credentials */}
          <div className="text-center p-4 bg-muted/50 rounded-lg">
            <p className="text-xs text-muted-foreground">
              *Demo credentials* <br />
              Username: <strong>admin</strong> <br />
              Password: <strong>password</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};