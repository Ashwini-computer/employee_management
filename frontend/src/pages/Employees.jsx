import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Plus,
  Search,
  Users,
  UserCheck,
  UserX,
  Building2,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import EmployeeTable from "../components/EmployeeTable";

import {
  getEmployees,
  deleteEmployee,
} from "../services/employeeService";

const Employees = () => {
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const [employees, setEmployees] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  /* ================= LOAD EMPLOYEES ================= */

  const loadEmployees = async () => {
    try {
      setLoading(true);

      const response =
        await getEmployees();

      const data =
        response?.data?.data ||
        response?.data ||
        [];

      setEmployees(
        Array.isArray(data)
          ? data
          : []
      );
    } catch (error) {
      console.error(
        "Employees error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Unable to load employees"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  /* ================= DELETE ================= */

  const handleDelete = async (id) => {
    const confirmed =
      window.confirm(
        "Are you sure you want to delete this employee?"
      );

    if (!confirmed) {
      return;
    }

    try {
      await deleteEmployee(id);

      alert(
        "Employee deleted successfully"
      );

      setEmployees((prev) =>
        prev.filter(
          (employee) =>
            employee._id !== id
        )
      );
    } catch (error) {
      console.error(
        "Delete employee error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Unable to delete employee"
      );
    }
  };

  /* ================= SEARCH ================= */

  const filteredEmployees = useMemo(() => {
    const keyword =
      search.trim().toLowerCase();

    if (!keyword) {
      return employees;
    }

    return employees.filter(
      (employee) =>
        employee.name
          ?.toLowerCase()
          .includes(keyword) ||

        employee.email
          ?.toLowerCase()
          .includes(keyword) ||

        employee.company
          ?.toLowerCase()
          .includes(keyword) ||

        employee.department
          ?.toLowerCase()
          .includes(keyword) ||

        employee.position
          ?.toLowerCase()
          .includes(keyword)
    );
  }, [employees, search]);

  /* ================= STATISTICS ================= */

  const totalEmployees =
    employees.length;

  const activeEmployees =
    employees.filter(
      (employee) =>
        employee.status === "Active"
    ).length;

  const inactiveEmployees =
    employees.filter(
      (employee) =>
        employee.status === "Inactive"
    ).length;

  const companies =
    new Set(
      employees
        .map(
          (employee) =>
            employee.company
        )
        .filter(Boolean)
    ).size;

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
              Loading employees...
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
        <div
          className="
            mb-6
            flex
            flex-col
            gap-4
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <div>
            <h1
              className="
                text-2xl
                font-bold
                text-gray-800
                sm:text-3xl
              "
            >
              Employees
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage all your employees
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              navigate(
                "/employees/add"
              )
            }
            className="
              flex
              items-center
              justify-center
              gap-2
              rounded-xl
              bg-blue-600
              px-5
              py-3
              text-sm
              font-semibold
              text-white
              shadow-sm
              transition
              hover:bg-blue-700
            "
          >
            <Plus size={18} />

            Add Employee
          </button>
        </div>

        {/* ================= STAT CARDS ================= */}
        <div
          className="
            mb-6
            grid
            gap-4
            sm:grid-cols-2
            lg:grid-cols-4
          "
        >
          {/* Total */}
          <div
            className="
              rounded-2xl
              border
              border-gray-200
              bg-white
              p-5
              shadow-sm
            "
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Total Employees
                </p>

                <h2 className="mt-2 text-3xl font-bold text-gray-800">
                  {totalEmployees}
                </h2>
              </div>

              <div className="rounded-xl bg-blue-100 p-3">
                <Users
                  size={24}
                  className="text-blue-600"
                />
              </div>
            </div>
          </div>

          {/* Active */}
          <div
            className="
              rounded-2xl
              border
              border-gray-200
              bg-white
              p-5
              shadow-sm
            "
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Active Employees
                </p>

                <h2 className="mt-2 text-3xl font-bold text-gray-800">
                  {activeEmployees}
                </h2>
              </div>

              <div className="rounded-xl bg-green-100 p-3">
                <UserCheck
                  size={24}
                  className="text-green-600"
                />
              </div>
            </div>
          </div>

          {/* Inactive */}
          <div
            className="
              rounded-2xl
              border
              border-gray-200
              bg-white
              p-5
              shadow-sm
            "
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Inactive Employees
                </p>

                <h2 className="mt-2 text-3xl font-bold text-gray-800">
                  {inactiveEmployees}
                </h2>
              </div>

              <div className="rounded-xl bg-red-100 p-3">
                <UserX
                  size={24}
                  className="text-red-600"
                />
              </div>
            </div>
          </div>

          {/* Companies */}
          <div
            className="
              rounded-2xl
              border
              border-gray-200
              bg-white
              p-5
              shadow-sm
            "
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Companies
                </p>

                <h2 className="mt-2 text-3xl font-bold text-gray-800">
                  {companies}
                </h2>
              </div>

              <div className="rounded-xl bg-purple-100 p-3">
                <Building2
                  size={24}
                  className="text-purple-600"
                />
              </div>
            </div>
          </div>
        </div>

        {/* ================= EMPLOYEE TABLE CARD ================= */}
        <div
          className="
            overflow-hidden
            rounded-2xl
            border
            border-gray-200
            bg-white
            shadow-sm
          "
        >

          {/* Card Header */}
          <div
            className="
              flex
              flex-col
              gap-4
              border-b
              border-gray-200
              p-5
              sm:flex-row
              sm:items-center
              sm:justify-between
              sm:p-6
            "
          >
            <div>
              <h2 className="text-lg font-bold text-gray-800">
                Employee List
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                {filteredEmployees.length} employee
                {filteredEmployees.length !== 1
                  ? "s"
                  : ""}{" "}
                found
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full sm:w-80">
              <Search
                size={18}
                className="
                  absolute
                  left-3
                  top-1/2
                  -translate-y-1/2
                  text-gray-400
                "
              />

              <input
                type="text"
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
                placeholder="Search employee..."
                className="
                  w-full
                  rounded-xl
                  border
                  border-gray-200
                  bg-gray-50
                  py-3
                  pl-10
                  pr-4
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

          {/* Table */}
          <EmployeeTable
            employees={
              filteredEmployees
            }
            onDelete={handleDelete}
          />
        </div>
      </main>
    </div>
  );
};

export default Employees;