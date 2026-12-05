
import { useCallback, useEffect, useState } from "react";

import {
  Users,
  UserCheck,
  UserX,
  IndianRupee,
  ArrowRight,
  RefreshCw,
  Building2,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";

import { getEmployees } from "../services/employeeService";

const DEPARTMENTS = [
  "IT",
  "HR",
  "Finance",
  "Marketing",
  "Sales",
];

const getEmployeeArray = (response) => {
  const candidates = [
    response?.data?.employees,
    response?.data?.data?.employees,
    response?.data?.data,
    response?.data,
    response?.employees,
  ];

  return candidates.find(Array.isArray) || [];
};

const formatSalary = (salary) =>
  `₹${Number(salary || 0).toLocaleString("en-IN")}`;

const normalizeStatus = (status) =>
  String(status || "").trim().toLowerCase();

const Dashboard = () => {
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadEmployees = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getEmployees();
      const employeeData = getEmployeeArray(response);

      setEmployees(employeeData);
    } catch (err) {
      console.error("Dashboard employee loading error:", err);

      setEmployees([]);
      setError(
        err?.response?.data?.message ||
          "Employees load झाले नाहीत. Backend/API तपासा."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEmployees();
  }, [loadEmployees]);

  // Employee statistics
  const totalEmployees = employees.length;

  const activeEmployees = employees.filter(
    (employee) => normalizeStatus(employee.status) === "active"
  ).length;

  const inactiveEmployees = employees.filter(
    (employee) => normalizeStatus(employee.status) === "inactive"
  ).length;

  const totalSalary = employees.reduce(
    (total, employee) => total + Number(employee.salary || 0),
    0
  );

  // Department statistics
  const departmentData = DEPARTMENTS.map((department) => {
    const departmentEmployees = employees.filter(
      (employee) =>
        String(employee.department || "").trim().toLowerCase() ===
        department.toLowerCase()
    );

    const departmentSalary = departmentEmployees.reduce(
      (total, employee) => total + Number(employee.salary || 0),
      0
    );

    return {
      name: department,
      count: departmentEmployees.length,
      salary: departmentSalary,
      percentage:
        totalSalary > 0
          ? Math.round((departmentSalary / totalSalary) * 100)
          : 0,
    };
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Navbar */}
      <Navbar setMobileOpen={setMobileOpen} />

      {/* Main Content */}
      <main className="min-h-screen w-full bg-gray-50 px-4 pb-8 pt-24 sm:px-6 lg:ml-64 lg:w-[calc(100%-16rem)]">
        {/* Page Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
              Admin Dashboard
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              तुमच्या Employee Management System चा संपूर्ण आढावा.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={loadEmployees}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <button
              type="button"
              onClick={() => navigate("/employees/add")}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              Add Employee
              <ArrowRight size={17} />
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div
            role="alert"
            className="mb-6 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <p className="text-sm text-red-700">{error}</p>

            <button
              type="button"
              onClick={loadEmployees}
              className="self-start rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 sm:self-auto"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Loading Indicator */}
        {loading && employees.length === 0 ? (
          <div className="flex min-h-[45vh] items-center justify-center">
            <div className="text-center">
              <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
              <p className="mt-4 text-sm text-gray-500">
                Loading dashboard...
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Statistics Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                title="Total Employees"
                value={totalEmployees}
                icon={Users}
                iconBg="bg-blue-100"
                iconColor="text-blue-600"
              />

              <StatCard
                title="Active Employees"
                value={activeEmployees}
                icon={UserCheck}
                iconBg="bg-green-100"
                iconColor="text-green-600"
              />

              <StatCard
                title="Inactive Employees"
                value={inactiveEmployees}
                icon={UserX}
                iconBg="bg-red-100"
                iconColor="text-red-600"
              />

              <StatCard
                title="Total Salary"
                value={formatSalary(totalSalary)}
                icon={IndianRupee}
                iconBg="bg-purple-100"
                iconColor="text-purple-600"
              />
            </div>

            {/* Main Dashboard Grid */}
            <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
              {/* Recent Employees */}
              <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm xl:col-span-2">
                <div className="flex items-center justify-between border-b border-gray-200 p-5 sm:p-6">
                  <div>
                    <h2 className="text-lg font-bold text-gray-800">
                      Recent Employees
                    </h2>
                    <p className="mt-1 text-xs text-gray-500">
                      Latest employee records
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate("/employees")}
                    className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
                  >
                    View All
                    <ArrowRight size={16} />
                  </button>
                </div>

                {employees.length === 0 ? (
                  <div className="px-5 py-16 text-center sm:px-6">
                    <Users
                      size={40}
                      className="mx-auto text-gray-300"
                    />

                    <p className="mt-3 text-sm font-medium text-gray-500">
                      {error
                        ? "Employee data सध्या उपलब्ध नाही."
                        : "No employees found."}
                    </p>

                    {!error && (
                      <button
                        type="button"
                        onClick={() => navigate("/employees/add")}
                        className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                      >
                        Add Employee
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="divide-y divide-gray-100">
                    {employees.slice(0, 5).map((employee, index) => {
                      const isActive =
                        normalizeStatus(employee.status) === "active";

                      return (
                        <div
                          key={employee._id || employee.id || index}
                          className="flex items-center justify-between gap-3 p-4 transition hover:bg-gray-50 sm:gap-4 sm:p-6"
                        >
                          {/* Employee Details */}
                          <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-600">
                              {employee.name?.charAt(0)?.toUpperCase() || "E"}
                            </div>

                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-gray-800">
                                {employee.name || "Unnamed Employee"}
                              </p>

                              <p className="truncate text-xs text-gray-500">
                                {employee.position || "Employee"}
                              </p>

                              <p className="mt-1 truncate text-xs text-gray-400 md:hidden">
                                {employee.department || "No department"}
                              </p>
                            </div>
                          </div>

                          {/* Department */}
                          <div className="hidden min-w-[100px] md:block">
                            <p className="text-xs text-gray-400">
                              Department
                            </p>
                            <p className="mt-1 text-sm font-medium text-gray-700">
                              {employee.department || "-"}
                            </p>
                          </div>

                          {/* Status */}
                          <span
                            className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold sm:px-3 ${
                              isActive
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {employee.status || "Unknown"}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>

              {/* Salary Overview */}
              <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                <div className="border-b border-gray-200 p-5 sm:p-6">
                  <h2 className="text-lg font-bold text-gray-800">
                    Salary Overview
                  </h2>
                  <p className="mt-1 text-xs text-gray-500">
                    Salary distribution by department
                  </p>
                </div>

                <div className="mx-5 mt-5 rounded-xl bg-blue-50 p-4 sm:mx-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
                      <IndianRupee size={22} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-gray-500">
                        Total Salary
                      </p>
                      <p className="break-words text-xl font-bold text-gray-800">
                        {formatSalary(totalSalary)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-5 p-5 sm:p-6">
                  {departmentData.map((department) => (
                    <div key={department.name}>
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <span className="text-sm font-medium text-gray-600">
                          {department.name}
                        </span>

                        <span className="text-right text-sm font-semibold text-gray-700">
                          {formatSalary(department.salary)}
                        </span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                        <div
                          className="h-full rounded-full bg-blue-600 transition-all duration-500"
                          style={{
                            width: `${department.percentage}%`,
                          }}
                        />
                      </div>

                      <p className="mt-1 text-right text-[11px] text-gray-400">
                        {department.count} employee
                        {department.count === 1 ? "" : "s"}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Department Overview */}
            <section className="mt-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5">
                <h2 className="text-lg font-bold text-gray-800">
                  Department Overview
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Employee distribution across departments
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {departmentData.map((department) => (
                  <div
                    key={department.name}
                    className="rounded-xl border border-gray-100 bg-gray-50 p-4 transition hover:border-blue-200 hover:bg-blue-50"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-gray-700">
                        {department.name}
                      </p>

                      <Building2
                        size={18}
                        className="text-blue-600"
                      />
                    </div>

                    <p className="mt-3 text-2xl font-bold text-gray-800">
                      {department.count}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Employee
                      {department.count === 1 ? "" : "s"}
                    </p>

                    <p className="mt-2 text-xs font-medium text-gray-600">
                      {formatSalary(department.salary)}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
