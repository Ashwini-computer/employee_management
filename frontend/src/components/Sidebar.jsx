import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  UserPlus,
  X,
} from "lucide-react";

const Sidebar = ({
  mobileOpen,
  setMobileOpen,
}) => {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Employees",
      path: "/employees",
      icon: Users,
    },
    {
      name: "Add Employee",
      path: "/employees/add",
      icon: UserPlus,
    },
  ];

  return (
    <>
      {/* =========================
          MOBILE OVERLAY
      ========================== */}
      {mobileOpen && (
        <div
          className="
            fixed
            inset-0
            z-40
            bg-black/50
            lg:hidden
          "
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* =========================
          SIDEBAR
      ========================== */}
      <aside
        className={`
          fixed
          left-0
          top-0
          z-50
          flex
          h-screen
          w-64
          flex-col
          bg-slate-950
          text-white
          shadow-xl
          transition-transform
          duration-300
          ease-in-out

          lg:translate-x-0

          ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >
        {/* =========================
            SIDEBAR HEADER
        ========================== */}
        <div
          className="
            flex
            h-20
            shrink-0
            items-center
            justify-between
            border-b
            border-slate-800
            px-5
          "
        >
          <div>
            <h1
              className="
                text-lg
                font-bold
                tracking-wide
                text-white
              "
            >
              EmployeeMS
            </h1>

            <p
              className="
                mt-1
                text-xs
                text-slate-400
              "
            >
              Management System
            </p>
          </div>

          {/* Mobile Close Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-lg
              text-slate-300
              transition
              hover:bg-slate-800
              hover:text-white
              lg:hidden
            "
            aria-label="Close sidebar"
          >
            <X size={21} />
          </button>
        </div>

        {/* =========================
            NAVIGATION
        ========================== */}
        <nav
          className="
            flex-1
            overflow-y-auto
            p-4
          "
        >
          <div className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => `
                    flex
                    min-h-[48px]
                    w-full
                    items-center
                    gap-3
                    rounded-xl
                    px-4
                    py-3
                    text-sm
                    font-semibold
                    transition-all
                    duration-200

                    ${
                      isActive
                        ? "bg-blue-600 text-white shadow-md"
                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                    }
                  `}
                >
                  <Icon size={20} />

                  <span>
                    {item.name}
                  </span>
                </NavLink>
              );
            })}
          </div>
        </nav>

        {/* =========================
            SIDEBAR FOOTER
        ========================== */}
        <div
          className="
            shrink-0
            border-t
            border-slate-800
            p-4
          "
        >
          <div
            className="
              rounded-xl
              bg-slate-900
              p-4
            "
          >
            <p
              className="
                text-xs
                text-slate-400
              "
            >
              Employee Management
            </p>

            <p
              className="
                mt-1
                text-sm
                font-semibold
                text-white
              "
            >
              MERN Application
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;