"use client";

import { useState, type SubmitEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ModeToggle } from "@/components/ui/theam-switch";
import toast from "react-hot-toast";
import api from "@/lib/api";

export default function Home() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleLogin(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await api.post("/api/auth", {
        email,
        password,
      });

      const role = response.data?.role;
      if (typeof role === "string" && role.trim().toUpperCase() === "ADMIN") {
        toast.success(response.data?.massage || "Login Successful");
        router.push("/dashboard");
      } else {
        const deniedMessage =
          "You do not have permission to access the dashboard.";
        console.error(deniedMessage, response.data);
        toast.error(deniedMessage);
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Something went wrong";
      console.error(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <div>
        <ModeToggle />
      </div>

      <div className=" h-screen bg-background text-foreground flex justify-center items-center">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle className="align-center text-center text-xl font-semibold">
              Login to your account
            </CardTitle>
            <CardDescription className="align-center text-center">
              Enter your email below to login to your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form id="login-form" onSubmit={handleLogin}>
              <div className="flex flex-col gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="email-spacing">Email</Label>
                  <Input
                    id="email-spacing"
                    type="email"
                    placeholder="m@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center">
                    <Label htmlFor="password-spacing">Password</Label>
                    <a
                      href="#"
                      className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                    >
                      Forgot your password?
                    </a>
                  </div>
                  <Input
                    id="password-spacing"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
            </form>
          </CardContent>
          <CardFooter className="flex-col gap-2">
            <Button
              type="submit"
              form="login-form"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? "Logging in..." : "Login"}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </>
  );
}
