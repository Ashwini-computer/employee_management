
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  UserRound,
  CalendarCheck,
  ClipboardList,
  Wallet,
  LogOut,
  Menu,
  X,
  Bell,
  Clock,
  CheckCircle2,
  CircleAlert,
  BriefcaseBusiness,
  ArrowUpRight,
  CalendarDays,
  Mail,
  Phone,
  Building2,
  MapPin
} from "lucide-react";

function EmployeeDashboard() {
  const navigate = useNavigate();

  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Read the logged-in user's information.
  let user = {};

  try {
    user = JSON.parse(localStorage.getItem("user") || "{}");
  } catch {
    user = {};
  }

  // The backend login response may contain employeeId.
  const employee = user.employee || {};

  const employeeName =
    employee.name ||
    user.name ||
    user.fullName ||
    "Employee";

  const employeeEmail =
    employee.email || user.email || "Email not available";

  const employeePosition =
    employee.position || "Employee";

  const employeeDepartment =
    employee.department || "Not assigned";

  const employeeId =
    employee.employeeCode ||
    employee.employeeId ||
    (user.employeeId &&
    typeof user.employeeId === "object"
      ? user.employeeId._id
      : user.employeeId) ||
    user.id ||
    "Not assigned";

  const initials = employeeName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/", { replace: true });
  };

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "My Profile", icon: UserRound },
    { name: "Attendance", icon: CalendarCheck },
    { name: "My Tasks", icon: ClipboardList },
    { name: "My Salary", icon: Wallet }
  ];

  const stats = [
    {
      title: "Attendance",
      value: "—",
      description: "Attendance data not connected",
      icon: CalendarCheck,
      color: "blue"
    },
    {
      title: "Pending Tasks",
      value: "—",
      description: "Task data not connected",
      icon: ClipboardList,
      color: "orange"
    },
    {
      title: "Completed Tasks",
      value: "—",
      description: "Task data not connected",
      icon: CheckCircle2,
      color: "green"
    },
    {
      title: "Monthly Salary",
      value: "—",
      description: "Salary data not connected",
      icon: Wallet,
      color: "purple"
    }
  ];

  const colorClasses = {
    blue: "bg-blue-50 text-blue-600",
    orange: "bg-orange-50 text-orange-600",
    green: "bg-green-50 text-green-600",
    purple: "bg-purple-50 text-purple-600"
  };

  const pageDescriptions = {
    Dashboard: "Your personal workspace at a glance.",
    "My Profile": "View your employee information.",
    Attendance: "Your attendance information will appear here.",
    "My Tasks": "View the tasks assigned to you.",
    "My Salary": "View your salary information."
  };

  const renderContent = () => {
    if (activeMenu === "My Profile") {
      return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-xl font-bold text-blue-700">
              {initials || "E"}
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                {employeeName}
              </h2>
              <p className="text-sm text-slate-500">
                {employeePosition}
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {[
              {
                label: "Employee ID",
                value: String(employeeId),
                icon: BriefcaseBusiness
              },
              {
                label: "Email Address",
                value: employeeEmail,
                icon: Mail
              },
              {
                label: "Department",
                value: employeeDepartment,
                icon: Building2
              },
              {
                label: "Phone",
                value: employee.phone || "Not available",
                icon: Phone
              },
              {
                label: "Position",
                value: employeePosition,
                icon: UserRound
              },
              {
                label: "Address",
                value: employee.address || "Not available",
                icon: MapPin
              }
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-xl bg-slate-50 p-4"
                >
                  <div className="mb-2 flex items-center gap-2 text-slate-500">
                    <Icon size={17} />
                    <span className="text-sm">{item.label}</span>
                  </div>
                  <p className="break-words font-semibold text-slate-800">
                    {item.value}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    if (activeMenu !== "Dashboard") {
      const PageIcon =
        menuItems.find((item) => item.name === activeMenu)?.icon ||
        ClipboardList;

      return (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <PageIcon size={30} />
          </div>

          <h2 className="text-xl font-bold text-slate-900">
            {activeMenu}
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            {pageDescriptions[activeMenu]}
          </p>

          <div className="mx-auto mt-6 max-w-md rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
            This module is ready for integration with your backend API.
            No live data is connected yet.
          </div>
        </div>
      );
    }

    return (
      <>
        {/* Statistics */}
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {stat.title}
                    </p>
                    <h3 className="mt-3 text-3xl font-bold text-slate-900">
                      {stat.value}
                    </h3>
                  </div>

                  <div
                    className={`rounded-xl p-3 ${colorClasses[stat.color]}`}
                  >
                    <Icon size={23} />
                  </div>
                </div>

                <p className="mt-4 text-xs leading-5 text-slate-500">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Main dashboard content */}
        <div className="mt-6 grid gap-6 xl:grid-cols-3">
          <div className="space-y-6 xl:col-span-2">
            {/* Welcome card */}
            <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 to-blue-500 p-6 text-white shadow-sm sm:p-8">
              <p className="text-sm font-medium text-blue-100">
                EMPLOYEE WORKSPACE
              </p>

              <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                Welcome back, {employeeName}!
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-6 text-blue-100">
                Manage your work, keep track of your information and
                stay connected with your team.
              </p>

              <button
                onClick={() => setActiveMenu("My Profile")}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
              >
                View My Profile
                <ArrowUpRight size={17} />
              </button>
            </div>

            {/* Quick access */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-5">
                <h2 className="text-lg font-bold text-slate-900">
                  Quick Access
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Open your employee workspace modules.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    title: "Attendance",
                    text: "Attendance records",
                    icon: CalendarCheck,
                    menu: "Attendance",
                    color: "bg-blue-50 text-blue-600"
                  },
                  {
                    title: "My Tasks",
                    text: "Work assignments",
                    icon: ClipboardList,
                    menu: "My Tasks",
                    color: "bg-orange-50 text-orange-600"
                  },
                  {
                    title: "My Salary",
                    text: "Salary information",
                    icon: Wallet,
                    menu: "My Salary",
                    color: "bg-purple-50 text-purple-600"
                  },
                  {
                    title: "My Profile",
                    text: "Personal information",
                    icon: UserRound,
                    menu: "My Profile",
                    color: "bg-green-50 text-green-600"
                  }
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.title}
                      onClick={() => setActiveMenu(item.menu)}
                      className="flex items-center gap-4 rounded-xl border border-slate-200 p-4 text-left transition hover:border-blue-300 hover:bg-blue-50/50"
                    >
                      <div className={`rounded-xl p-3 ${item.color}`}>
                        <Icon size={22} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-slate-800">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {item.text}
                        </p>
                      </div>

                      <ArrowUpRight
                        size={17}
                        className="text-slate-400"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Employee information */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                My Information
              </h2>
              <UserRound className="text-blue-600" size={22} />
            </div>

            <div className="flex flex-col items-center border-b border-slate-100 pb-6 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-700">
                {initials || "E"}
              </div>

              <h3 className="mt-4 text-lg font-bold text-slate-900">
                {employeeName}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {employeePosition}
              </p>

              <span className="mt-3 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                Signed In
              </span>
            </div>

            <div className="space-y-5 pt-5">
              <div className="flex items-start gap-3">
                <Mail size={19} className="mt-0.5 text-slate-400" />
                <div className="min-w-0">
                  <p className="text-xs text-slate-500">Email</p>
                  <p className="mt-1 break-all text-sm font-medium text-slate-800">
                    {employeeEmail}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Building2 size={19} className="mt-0.5 text-slate-400" />
                <div>
                  <p className="text-xs text-slate-500">Department</p>
                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {employeeDepartment}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <BriefcaseBusiness
                  size={19}
                  className="mt-0.5 text-slate-400"
                />
                <div>
                  <p className="text-xs text-slate-500">Employee ID</p>
                  <p className="mt-1 break-all text-sm font-medium text-slate-800">
                    {String(employeeId)}
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setActiveMenu("My Profile")}
              className="mt-6 w-full rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              View Full Profile
            </button>
          </div>
        </div>

        {/* Notice */}
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <CircleAlert
            size={21}
            className="mt-0.5 shrink-0 text-amber-600"
          />
          <div>
            <p className="font-semibold text-amber-900">
              Dashboard data integration pending
            </p>
            <p className="mt-1 text-sm leading-6 text-amber-800">
              Attendance, task and salary cards currently show placeholders.
              Connect the appropriate authenticated APIs before displaying
              actual employee records.
            </p>
          </div>
        </div>
      </>
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <button
          aria-label="Close navigation"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-slate-950 text-white transition-transform duration-300 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <div>
            <h1 className="text-xl font-bold">EmployeeMS</h1>
            <p className="mt-1 text-xs text-slate-400">
              Employee Portal
            </p>
          </div>

          <button
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-lg p-2 text-slate-300 hover:bg-white/10 lg:hidden"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-4 py-6">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Workspace
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const selected = activeMenu === item.name;

              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActiveMenu(item.name);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    selected
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-950/20"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon size={20} />
                  {item.name}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-white/10 p-4">
          <div className="mb-4 rounded-xl bg-white/5 p-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 font-bold">
                {initials || "E"}
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">
                  {employeeName}
                </p>
                <p className="truncate text-xs text-slate-400">
                  Employee
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-300 transition hover:bg-red-500/10 hover:text-red-200"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main area */}
      <div className="min-h-screen lg:pl-64">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-4 shadow-sm sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={23} />
            </button>

            <div>
              <h1 className="text-lg font-bold text-slate-900 sm:text-xl">
                Employee Portal
              </h1>
              <p className="hidden text-xs text-slate-500 sm:block">
                Manage your work efficiently
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate-800">
                {employeeName}
              </p>
              <p className="text-xs text-slate-500">
                {employeeDepartment}
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-blue-100 bg-blue-50 font-bold text-blue-700">
              {initials || "E"}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="mx-auto max-w-[1600px] p-4 sm:p-6 lg:p-8">
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                {activeMenu}
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                {pageDescriptions[activeMenu]}
              </p>
            </div>

            <div className="flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-600 shadow-sm">
              <CalendarDays size={17} className="text-blue-600" />
              Employee Workspace
            </div>
          </div>

          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default EmployeeDashboard;
