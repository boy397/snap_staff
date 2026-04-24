"use client";

import api from "@/services/api";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const LoginForm = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"user" | "admin">("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    const checkSession = () => {
      const token = localStorage.getItem("token");
      const userType = localStorage.getItem("userType");

      if (token && (userType === "user" || userType === "admin")) {
        router.push(
          `/${userType}/dashboard` as `/${"user" | "admin"}/dashboard`,
        );
      } else {
        setCheckingSession(false);
      }
    };

    checkSession();
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const endpoint = "/auth/login";

      const response = await api.post(endpoint, {
        email,
        password,
      });

      const { token, name } = response.data;

      if (token) {
        localStorage.setItem("token", token);
        localStorage.setItem("userName", name);
        localStorage.setItem("userType", activeTab);

        router.push(
          `/${activeTab}/dashboard` as `/${"user" | "admin"}/dashboard`,
        );
      } else {
        setError("Login failed. No token received.");
      }
    } catch (err: unknown) {
      if (typeof err === "object" && err !== null && "response" in err) {
        setError(
          (err as { response: { data: { message: string } } }).response.data
            .message || "Something went wrong. Please try again.",
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleBypass = () => {
    localStorage.setItem("token", "dev-token");
    localStorage.setItem("userName", "Dev User");
    localStorage.setItem("userType", activeTab);

    router.push(
      `/${activeTab}/dashboard` as `/${"user" | "admin"}/dashboard`,
    );
  };

  if (checkingSession) {
    return (
      <div className="flex h-100 w-full max-w-md items-center justify-center rounded-2xl border border-gray-100 bg-white p-8 shadow-xl">
        <Loader2 className="h-8 w-8 animate-spin text-red-600" />
      </div>
    );
  }

  return (
    <div className="w-full max-w-md space-y-8 rounded-2xl border border-gray-100 bg-white p-8 shadow-xl">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold tracking-tight text-gray-900">
          Welcome Back
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          Sign in to your {activeTab === "user" ? "User" : "Admin"} account
        </p>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={(value) => {
          setActiveTab(value as "user" | "admin");
          setError("");
        }}
        className="w-full">
        <TabsList className="grid h-12 w-full grid-cols-2 rounded-xl bg-gray-100 p-1">
          <TabsTrigger
            value="user"
            className="rounded-lg text-sm font-medium transition-all duration-200 data-[state=active]:bg-white data-[state=active]:text-red-600 data-[state=active]:shadow-none">
            User Login
          </TabsTrigger>

          <TabsTrigger
            value="admin"
            className="rounded-lg text-sm font-medium transition-all duration-200 data-[state=active]:bg-white data-[state=active]:text-red-600 data-[state=active]:shadow-none">
            Admin Login
          </TabsTrigger>
        </TabsList>

        <TabsContent
          value="user"
          className="mt-6">
          <FormFields
            handleLogin={handleLogin}
            handleBypass={handleBypass}
            email={email}
            setEmail={setEmail}
            password={password}
            setPassword={setPassword}
            showPassword={showPassword}
            setShowPassword={setShowPassword}
            loading={loading}
            error={error}
          />
        </TabsContent>

        <TabsContent
          value="admin"
          className="mt-6">
          <FormFields
            handleLogin={handleLogin}
            handleBypass={handleBypass}
            email={email}
            setEmail={setEmail}
            password={password}
            setPassword={setPassword}
            showPassword={showPassword}
            setShowPassword={setShowPassword}
            loading={loading}
            error={error}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};

interface FormFieldsProps {
  handleLogin: (e: React.FormEvent) => void;
  handleBypass: () => void;
  email: string;
  setEmail: React.Dispatch<React.SetStateAction<string>>;
  password: string;
  setPassword: React.Dispatch<React.SetStateAction<string>>;
  showPassword: boolean;
  setShowPassword: React.Dispatch<React.SetStateAction<boolean>>;
  loading: boolean;
  error: string;
}

const FormFields = ({
  handleLogin,
  handleBypass,
  email,
  setEmail,
  password,
  setPassword,
  showPassword,
  setShowPassword,
  loading,
  error,
}: FormFieldsProps) => {
  return (
    <form
      className="space-y-6"
      onSubmit={handleLogin}>
      <div className="space-y-4">
        <div className="space-y-2">
          <Label>Email address</Label>
          <Input
            type="email"
            required
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-11"
          />
        </div>

        <div className="space-y-2">
          <Label>Password</Label>
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              required
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-11 pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-3 flex items-center text-gray-400">
              {showPassword ?
                <EyeOff className="h-5 w-5" />
              : <Eye className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-100 bg-red-50 p-3 text-center text-sm text-red-600">
          {error}
        </div>
      )}

      <Button
        type="submit"
        className="h-11 w-full bg-red-600 text-base font-semibold text-white shadow-lg shadow-red-600/20 transition-all hover:scale-[1.02] hover:bg-red-700 active:scale-[0.98]"
        disabled={loading}>
        {loading ?
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Signing in...
          </>
        : "Sign In"}
      </Button>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-gray-200" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-white px-2 text-gray-500">Development Mode</span>
        </div>
      </div>

      <Button
        type="button"
        variant="outline"
        onClick={handleBypass}
        className="h-11 w-full border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50">
        Bypass Login (Dev Mode)
      </Button>
    </form>
  );
};

export default LoginForm;
