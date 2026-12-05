import {
  useEffect,
  useState,
} from "react";

import {
  ArrowLeft,
  Save,
} from "lucide-react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  getEmployeeById,
  updateEmployee,
} from "../services/employeeService";

const EditEmployee = () => {
  const navigate = useNavigate();

  const { id } = useParams();

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      phone: "",
      company: "",
      department: "",
      position: "",
      salary: "",
      joiningDate: "",
      status: "Active",
      address: "",
    });

  /* ================= LOAD EMPLOYEE ================= */

  useEffect(() => {
    loadEmployee();
  }, [id]);

  const loadEmployee = async () => {
    try {
      setLoading(true);

      const response =
        await getEmployeeById(id);

      const employee =
        response?.data?.data ||
        response?.data;

      if (!employee) {
        throw new Error(
          "Employee not found"
        );
      }

      setFormData({
        name: employee.name || "",
        email: employee.email || "",
        phone: employee.phone || "",
        company:
          employee.company || "",
        department:
          employee.department || "",
        position:
          employee.position || "",
        salary:
          employee.salary ?? "",
        joiningDate:
          employee.joiningDate
            ? new Date(
                employee.joiningDate
              )
                .toISOString()
                .split("T")[0]
            : "",
        status:
          employee.status ||
          "Active",
        address:
          employee.address || "",
      });
    } catch (error) {
      console.error(
        "Load employee error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Unable to load employee"
      );

      navigate("/employees");
    } finally {
      setLoading(false);
    }
  };

  /* ================= HANDLE CHANGE ================= */

  const handleChange = (e) => {
    const {
      name,
      value,
    } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* ================= UPDATE ================= */

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      await updateEmployee(id, {
        ...formData,
        salary: Number(
          formData.salary
        ),
      });

      alert(
        "Employee updated successfully"
      );

      navigate("/employees");
    } catch (error) {
      console.error(
        "Update employee error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Unable to update employee"
      );
    } finally {
      setSaving(false);
    }
  };

  /* ================= LOADING ================= */

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">

        <Sidebar
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
        />

        <Navbar
          setMobileOpen={setMobileOpen}
        />

        <main
          className="
            flex
            min-h-screen
            items-center
            justify-center
            px-4
            pt-20
            lg:ml-64
          "
        >
          <div className="flex flex-col items-center gap-3">

            <div
              className="
                h-10
                w-10
                animate-spin
                rounded-full
                border-4
                border-blue-100
                border-t-blue-600
              "
            />

            <p className="text-sm text-gray-500">
              Loading employee...
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Sidebar */}
      <Sidebar
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Navbar */}
      <Navbar
        setMobileOpen={setMobileOpen}
      />

      {/* ================= MAIN ================= */}
      <main
        className="
          min-h-screen
          px-4
          pb-8
          pt-24
          sm:px-6
          lg:ml-64
        "
      >

        {/* ================= PAGE HEADER ================= */}
        <div className="mb-6 flex items-center gap-3">

          <button
            type="button"
            onClick={() =>
              navigate("/employees")
            }
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-xl
              border
              border-gray-200
              bg-white
              text-gray-600
              shadow-sm
              transition
              hover:bg-gray-100
            "
          >
            <ArrowLeft size={20} />
          </button>

          <div>
            <h1
              className="
                text-2xl
                font-bold
                text-gray-800
                sm:text-3xl
              "
            >
              Edit Employee
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Update employee information
            </p>
          </div>
        </div>

        {/* ================= FORM ================= */}
        <form
          onSubmit={handleSubmit}
          className="
            overflow-hidden
            rounded-2xl
            border
            border-gray-200
            bg-white
            shadow-sm
          "
        >

          {/* Inputs */}
          <div
            className="
              grid
              gap-5
              p-5
              sm:grid-cols-2
              sm:p-6
              lg:grid-cols-3
            "
          >

            <FormInput
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <FormInput
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <FormInput
              label="Phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <FormInput
              label="Company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              required
            />

            {/* Department */}
            <div>
              <label
                className="
                  mb-2
                  block
                  text-sm
                  font-semibold
                  text-gray-700
                "
              >
                Department
              </label>

              <select
                name="department"
                value={
                  formData.department
                }
                onChange={handleChange}
                required
                className="
                  w-full
                  rounded-xl
                  border
                  border-gray-200
                  bg-gray-50
                  px-4
                  py-3
                  text-sm
                  outline-none
                  transition
                  focus:border-blue-500
                  focus:bg-white
                  focus:ring-2
                  focus:ring-blue-100
                "
              >
                <option value="">
                  Select Department
                </option>

                <option value="IT">
                  IT
                </option>

                <option value="HR">
                  HR
                </option>

                <option value="Finance">
                  Finance
                </option>

                <option value="Marketing">
                  Marketing
                </option>

                <option value="Sales">
                  Sales
                </option>
              </select>
            </div>

            <FormInput
              label="Position"
              name="position"
              value={formData.position}
              onChange={handleChange}
              required
            />

            <FormInput
              label="Salary"
              name="salary"
              type="number"
              value={formData.salary}
              onChange={handleChange}
              min="0"
              required
            />

            <FormInput
              label="Joining Date"
              name="joiningDate"
              type="date"
              value={
                formData.joiningDate
              }
              onChange={handleChange}
              required
            />

            {/* Status */}
            <div>
              <label
                className="
                  mb-2
                  block
                  text-sm
                  font-semibold
                  text-gray-700
                "
              >
                Status
              </label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="
                  w-full
                  rounded-xl
                  border
                  border-gray-200
                  bg-gray-50
                  px-4
                  py-3
                  text-sm
                  outline-none
                  transition
                  focus:border-blue-500
                  focus:bg-white
                  focus:ring-2
                  focus:ring-blue-100
                "
              >
                <option value="Active">
                  Active
                </option>

                <option value="Inactive">
                  Inactive
                </option>
              </select>
            </div>

            {/* Address */}
            <div
              className="
                sm:col-span-2
                lg:col-span-3
              "
            >
              <label
                className="
                  mb-2
                  block
                  text-sm
                  font-semibold
                  text-gray-700
                "
              >
                Address
              </label>

              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows={4}
                className="
                  w-full
                  resize-none
                  rounded-xl
                  border
                  border-gray-200
                  bg-gray-50
                  px-4
                  py-3
                  text-sm
                  outline-none
                  transition
                  focus:border-blue-500
                  focus:bg-white
                  focus:ring-2
                  focus:ring-blue-100
                "
              />
            </div>
          </div>

          {/* ================= BUTTONS ================= */}
          <div
            className="
              flex
              flex-col-reverse
              gap-3
              border-t
              border-gray-200
              p-5
              sm:flex-row
              sm:justify-end
              sm:p-6
            "
          >

            <button
              type="button"
              onClick={() =>
                navigate("/employees")
              }
              className="
                rounded-xl
                border
                border-gray-200
                bg-white
                px-6
                py-3
                text-sm
                font-semibold
                text-gray-700
                transition
                hover:bg-gray-100
              "
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="
                flex
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-blue-600
                px-6
                py-3
                text-sm
                font-semibold
                text-white
                shadow-sm
                transition
                hover:bg-blue-700
                disabled:cursor-not-allowed
                disabled:opacity-60
              "
            >
              <Save size={17} />

              {saving
                ? "Updating..."
                : "Update Employee"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

/* ================= FORM INPUT ================= */

const FormInput = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  required = false,
  min,
}) => {
  return (
    <div>
      <label
        className="
          mb-2
          block
          text-sm
          font-semibold
          text-gray-700
        "
      >
        {label}
      </label>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        min={min}
        className="
          w-full
          rounded-xl
          border
          border-gray-200
          bg-gray-50
          px-4
          py-3
          text-sm
          outline-none
          transition
          focus:border-blue-500
          focus:bg-white
          focus:ring-2
          focus:ring-blue-100
        "
      />
    </div>
  );
};

export default EditEmployee;