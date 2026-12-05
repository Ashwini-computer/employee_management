
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserPlus, ArrowLeft } from "lucide-react";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const initialForm = {
  name: "",
  email: "",
  password: "",
  phone: "",
  company: "",
  department: "",
  position: "",
  salary: "",
  joiningDate: "",
  address: "",
  status: "Active"
};

export default function CreateEmployeeAccount() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/admin/employees`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          throw new Error(
            data.message || "You do not have permission to create accounts."
          );
        }
        throw new Error(data.message || "Could not create employee account");
      }

      setMessage(
        `Account created for ${data.employee.name} (${data.account.email}).`
      );
      setForm(initialForm);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    ["name", "Full Name", "text", true],
    ["email", "Email Address", "email", true],
    ["password", "Temporary Password (minimum 8 characters)", "password", true],
    ["phone", "Phone", "tel", false],
    ["company", "Company", "text", false],
    ["department", "Department", "text", false],
    ["position", "Position", "text", false],
    ["salary", "Salary", "number", false],
    ["joiningDate", "Joining Date", "date", false],
    ["address", "Address", "text", false]
  ];

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <button
          type="button"
          onClick={() => navigate("/dashboard")}
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-900"
        >
          <ArrowLeft size={18} />
          Back to Admin Dashboard
        </button>

        <section className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
          <div className="bg-blue-700 px-6 py-6 text-white sm:px-8">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-white/15 p-3">
                <UserPlus size={25} />
              </div>
              <div>
                <h1 className="text-2xl font-bold">
                  Create Employee Account
                </h1>
                <p className="mt-1 text-sm text-blue-100">
                  Add employee details and login credentials
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 p-6 sm:p-8">
            {message && (
              <div role="status" className="rounded-lg bg-green-50 p-3 text-sm text-green-800">
                {message}
              </div>
            )}

            {error && (
              <div role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {fields.map(([name, label, type, required]) => (
                <label
                  key={name}
                  className={`block text-sm font-medium text-slate-700 ${
                    name === "address" ? "sm:col-span-2" : ""
                  }`}
                >
                  {label}
                  <input
                    type={type}
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    required={required}
                    minLength={name === "password" ? 8 : undefined}
                    min={name === "salary" ? 0 : undefined}
                    autoComplete={
                      name === "password" ? "new-password" : undefined
                    }
                    className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </label>
              ))}

              <label className="block text-sm font-medium text-slate-700">
                Account Status
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 outline-none focus:border-blue-600"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </label>
            </div>

            <p className="text-sm text-slate-500">
              The password will be hashed before it is stored. Share the
              temporary password securely with the employee.
            </p>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              <UserPlus size={18} />
              {loading ? "Creating Account..." : "Create Employee Account"}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
