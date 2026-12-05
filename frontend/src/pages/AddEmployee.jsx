
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  UserPlus,
  Eye,
  EyeOff,
  LoaderCircle,
} from "lucide-react";
import axios from "axios";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const initialForm = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  phone: "",
  company: "",
  department: "IT",
  position: "",
  salary: "",
  joiningDate: "",
  status: "Active",
  address: "",
};

const AddEmployee = () => {
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [formData, setFormData] = useState(initialForm);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    const email = formData.email.trim().toLowerCase();

    if (!formData.name.trim()) {
      setError("Employee name is required.");
      return;
    }

    if (!email) {
      setError("Email is required.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Password and Confirm Password do not match.");
      return;
    }

    if (
      formData.salary !== "" &&
      (!Number.isFinite(Number(formData.salary)) ||
        Number(formData.salary) < 0)
    ) {
      setError("Please enter a valid salary.");
      return;
    }

    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    let user = null;

    try {
      user = JSON.parse(storedUser);
    } catch {
      user = null;
    }

    if (!token || user?.role !== "admin") {
      setError("Please login with an Admin account first.");
      return;
    }

    const payload = {
      name: formData.name.trim(),
      email,
      password: formData.password,
      phone: formData.phone.trim(),
      company: formData.company.trim(),
      department: formData.department,
      position: formData.position.trim(),
      salary:
        formData.salary === "" ? 0 : Number(formData.salary),
      joiningDate: formData.joiningDate || undefined,
      status: formData.status,
      address: formData.address.trim(),
    };

    try {
      setLoading(true);

      const response = await axios.post(
        `${API_URL}/admin/employees`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      setSuccess(
        response.data?.message ||
          "Employee and login account created successfully."
      );

      setFormData(initialForm);

      // Give the success message time to be read.
      window.setTimeout(() => {
        navigate("/employees");
      }, 1000);
    } catch (err) {
      if (err.response?.status === 401) {
        setError("Session expired. Please login again.");
      } else if (err.response?.status === 403) {
        setError("Only Admin can create employee accounts.");
      } else {
        setError(
          err.response?.data?.message ||
            "Unable to create employee. Please check the backend."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const labelClass =
    "block text-sm font-medium text-gray-700";

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <Navbar setMobileOpen={setMobileOpen} />

      <main className="min-h-screen w-full bg-gray-50 px-4 pb-10 pt-24 sm:px-6 lg:ml-64 lg:w-[calc(100%-16rem)]">
        <div className="mx-auto max-w-5xl">
          {/* Page heading */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <button
                type="button"
                onClick={() => navigate("/employees")}
                className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-blue-600"
              >
                <ArrowLeft size={17} />
                Back to Employees
              </button>

              <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
                Add Employee
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Create employee details and login credentials together.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm font-medium text-blue-700">
              <UserPlus size={19} />
              Admin access
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="space-y-6">
              {/* Personal Information */}
              <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
                <h2 className="text-lg font-bold text-gray-800">
                  Personal Information
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Enter the employee's basic information.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor="name">
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Enter full name"
                      autoComplete="name"
                      required
                    />
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="phone">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Enter phone number"
                      autoComplete="tel"
                    />
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="company">
                      Company
                    </label>
                    <input
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Enter company name"
                    />
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="address">
                      Address
                    </label>
                    <input
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Enter address"
                      autoComplete="street-address"
                    />
                  </div>
                </div>
              </section>

              {/* Employment Information */}
              <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
                <h2 className="text-lg font-bold text-gray-800">
                  Employment Information
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Add the employee's job details.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor="department">
                      Department *
                    </label>
                    <select
                      id="department"
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      className={inputClass}
                      required
                    >
                      <option value="IT">IT</option>
                      <option value="HR">HR</option>
                      <option value="Finance">Finance</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Sales">Sales</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="position">
                      Position *
                    </label>
                    <input
                      id="position"
                      name="position"
                      value={formData.position}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="e.g. MERN Stack Developer"
                      required
                    />
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="salary">
                      Monthly Salary (₹)
                    </label>
                    <input
                      id="salary"
                      name="salary"
                      type="number"
                      min="0"
                      value={formData.salary}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Enter salary"
                    />
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="joiningDate">
                      Joining Date
                    </label>
                    <input
                      id="joiningDate"
                      name="joiningDate"
                      type="date"
                      value={formData.joiningDate}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="status">
                      Employee Status
                    </label>
                    <select
                      id="status"
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </div>
              </section>

              {/* Login Credentials */}
              <section className="rounded-2xl border border-blue-200 bg-white p-5 shadow-sm sm:p-7">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                    <UserPlus size={22} />
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-gray-800">
                      Login Account
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                      These credentials will be used by the employee to sign in.
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className={labelClass} htmlFor="email">
                      Login Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="employee@example.com"
                      autoComplete="email"
                      required
                    />
                    <p className="mt-1.5 text-xs text-gray-500">
                      This email must be unique and will be used for login.
                    </p>
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="password">
                      Password *
                    </label>
                    <div className="relative">
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        value={formData.password}
                        onChange={handleChange}
                        className={`${inputClass} pr-12`}
                        placeholder="At least 8 characters"
                        autoComplete="new-password"
                        minLength={8}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((value) => !value)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
                      >
                        {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      className={labelClass}
                      htmlFor="confirmPassword"
                    >
                      Confirm Password *
                    </label>
                    <div className="relative">
                      <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className={`${inputClass} pr-12`}
                        placeholder="Re-enter password"
                        autoComplete="new-password"
                        minLength={8}
                        required
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword((value) => !value)
                        }
                        aria-label={
                          showConfirmPassword
                            ? "Hide confirm password"
                            : "Show confirm password"
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
                      >
                        {showConfirmPassword ? (
                          <EyeOff size={19} />
                        ) : (
                          <Eye size={19} />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <p className="mt-4 rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                  Password सुरक्षितपणे backend मध्ये hash केला जाईल. Employee ला
                  login credentials सुरक्षित माध्यमातून द्या.
                </p>
              </section>

              {/* Form Messages */}
              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                  {error}
                </div>
              )}

              {success && (
                <div
                  role="status"
                  className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700"
                >
                  {success}
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => navigate("/employees")}
                  disabled={loading}
                  className="rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-60"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <LoaderCircle size={18} className="animate-spin" />
                      Creating Account...
                    </>
                  ) : (
                    <>
                      <UserPlus size={18} />
                      Create Employee & Login
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default AddEmployee;
