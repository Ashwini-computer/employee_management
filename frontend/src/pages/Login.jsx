
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  BriefcaseBusiness
} from "lucide-react";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: formData.email.trim().toLowerCase(),
          password: formData.password
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Login failed. Please try again.");
      }

      if (!data.token || !data.user?.role) {
        throw new Error("Invalid login response from server.");
      }

      const role = data.user.role.toLowerCase();

      if (role !== "admin" && role !== "employee") {
        throw new Error("Your account has an invalid role.");
      }

      // Save the authenticated session.
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // Redirect according to the role returned by the backend.
      if (role === "admin") {
        navigate("/dashboard", { replace: true });
      } else {
        navigate("/employee/dashboard", { replace: true });
      }
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to the server. Please check your backend."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8 sm:px-6">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-2">

        {/* Left side */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-blue-700 p-10 text-white lg:flex">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10" />
          <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-blue-500/40" />

          <div className="relative z-10 flex items-center gap-3">
            <div className="rounded-xl bg-white/15 p-3">
              <Users size={30} />
            </div>
            <div>
              <h1 className="text-xl font-bold">EmployeeMS</h1>
              <p className="text-sm text-blue-100">
                Management System
              </p>
            </div>
          </div>

          <div className="relative z-10 py-10">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm">
              <ShieldCheck size={18} />
              Secure Employee Portal
            </span>

            <h2 className="mb-5 text-4xl font-bold leading-tight">
              Manage your team.
              <br />
              Empower your people.
            </h2>

            <p className="max-w-md leading-7 text-blue-100">
              Access your workspace to manage employees, track
              information and stay connected with your organization.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <ShieldCheck size={20} />
                <span className="text-sm">Role-based access</span>
              </div>
              <div className="flex items-center gap-3">
                <BriefcaseBusiness size={20} />
                <span className="text-sm">One portal for your workplace</span>
              </div>
            </div>
          </div>

          <p className="relative z-10 text-sm text-blue-100">
            © {new Date().getFullYear()} EmployeeMS. All rights reserved.
          </p>
        </div>

        {/* Right side: Login form */}
        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-12">
          <div className="w-full max-w-md">
            <div className="mb-8 lg:hidden">
              <div className="mb-4 inline-flex rounded-xl bg-blue-600 p-3 text-white">
                <Users size={28} />
              </div>
              <h1 className="text-2xl font-bold text-slate-900">
                EmployeeMS
              </h1>
              <p className="text-sm text-slate-500">
                Management System
              </p>
            </div>

            <div className="mb-8">
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-600">
                Welcome back
              </p>

              <h2 className="text-3xl font-bold text-slate-900">
                Sign in to your account
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Enter your registered email and password to continue.
                Your dashboard will open according to your account role.
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Email Address
                </label>

                <div className="flex items-center rounded-xl border border-slate-200 bg-white transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100">
                  <Mail className="ml-4 shrink-0 text-slate-400" size={20} />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="username"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl bg-transparent px-3 py-3.5 text-sm text-slate-800 outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Password
                </label>

                <div className="flex items-center rounded-xl border border-slate-200 bg-white transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100">
                  <LockKeyhole
                    className="ml-4 shrink-0 text-slate-400"
                    size={20}
                  />

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full min-w-0 bg-transparent px-3 py-3.5 text-sm text-slate-800 outline-none"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="mr-3 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Sign In"}
                {!loading && <ArrowRight size={19} />}
              </button>
            </form>

            <div className="mt-7 flex items-start gap-3 rounded-xl bg-slate-50 p-4">
              <ShieldCheck
                className="mt-0.5 shrink-0 text-blue-600"
                size={20}
              />
              <p className="text-xs leading-5 text-slate-500">
                Sign in using the credentials assigned to your account.
                Access to Admin and Employee features is controlled by
                the server.
              </p>
            </div>

            <p className="mt-7 text-center text-xs text-slate-400">
              Secure access · Employee Management System
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
