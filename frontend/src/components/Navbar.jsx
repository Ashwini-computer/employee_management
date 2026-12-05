import {
  Menu,
  Bell,
  UserCircle,
} from "lucide-react";

const Navbar = ({
  setMobileOpen,
}) => {
  return (
    <header
      className="
        fixed
        left-0
        right-0
        top-0
        z-50
        flex
        h-20
        items-center
        justify-between
        border-b
        border-gray-200
        bg-white
        px-4
        shadow-sm

        sm:px-6

        lg:left-64
      "
    >
      {/* ================= LEFT SECTION ================= */}
      <div className="flex items-center gap-3">

        {/* Mobile Menu */}
        <button
          type="button"
          onClick={() =>
            setMobileOpen(true)
          }
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-lg
            text-gray-700
            transition
            hover:bg-gray-100
            lg:hidden
          "
          aria-label="Open menu"
        >
          <Menu size={23} />
        </button>

        {/* Title */}
        <div>
          <h2
            className="
              text-xl
              font-bold
              text-gray-800
              sm:text-2xl
            "
          >
            Employee Management
          </h2>

          <p
            className="
              mt-0.5
              text-xs
              text-gray-500
              sm:text-sm
            "
          >
            Manage your employees efficiently
          </p>
        </div>
      </div>

      {/* ================= RIGHT SECTION ================= */}
      <div
        className="
          ml-auto
          flex
          items-center
          gap-2
          sm:gap-4
        "
      >
        {/* Notification */}
        <button
          type="button"
          className="
            relative
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            text-gray-700
            transition
            hover:bg-gray-100
          "
          aria-label="Notifications"
        >
          <Bell size={21} />

          <span
            className="
              absolute
              right-1.5
              top-1.5
              h-2
              w-2
              rounded-full
              border-2
              border-white
              bg-red-500
            "
          />
        </button>

        {/* Profile */}
        <div
          className="
            flex
            items-center
            gap-2
            border-l
            border-gray-200
            pl-3
            sm:pl-4
          "
        >
          <UserCircle
            size={34}
            className="text-blue-600"
          />

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-gray-800">
              Admin
            </p>

            <p className="text-xs text-gray-500">
              Administrator
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;