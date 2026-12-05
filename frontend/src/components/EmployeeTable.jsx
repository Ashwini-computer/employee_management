import {
  Edit,
  Trash2,
  Eye
} from "lucide-react";

import {
  useNavigate
} from "react-router-dom";

const EmployeeTable = ({
  employees,
  onDelete
}) => {
  const navigate = useNavigate();

  if (!employees.length) {
    return (
      <div className="py-16 text-center">
        <p className="text-gray-500">
          No employees found.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[900px]">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50">
            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
              Employee
            </th>

            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
              Company
            </th>

            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
              Department
            </th>

            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
              Position
            </th>

            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
              Salary
            </th>

            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
              Status
            </th>

            <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
              Action
            </th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr
              key={employee._id}
              className="border-b border-gray-100 transition hover:bg-gray-50"
            >
              <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600">
                    {employee.name
                      ?.charAt(0)
                      ?.toUpperCase()}
                  </div>

                  <div>
                    <p className="font-semibold text-gray-800">
                      {employee.name}
                    </p>

                    <p className="text-xs text-gray-500">
                      {employee.email}
                    </p>
                  </div>
                </div>
              </td>

              <td className="px-5 py-4 text-sm text-gray-600">
                {employee.company}
              </td>

              <td className="px-5 py-4 text-sm text-gray-600">
                {employee.department}
              </td>

              <td className="px-5 py-4 text-sm text-gray-600">
                {employee.position}
              </td>

              <td className="px-5 py-4 text-sm font-semibold text-gray-700">
                ₹
                {Number(
                  employee.salary
                ).toLocaleString("en-IN")}
              </td>

              <td className="px-5 py-4">
                <span
                  className={`
                    rounded-full px-3 py-1
                    text-xs font-semibold
                    ${
                      employee.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }
                  `}
                >
                  {employee.status}
                </span>
              </td>

              <td className="px-5 py-4">
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() =>
                      navigate(
                        `/employees/edit/${employee._id}`
                      )
                    }
                    className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                    title="Edit"
                  >
                    <Edit size={16} />
                  </button>

                  <button
                    onClick={() =>
                      navigate(
                        `/employees/edit/${employee._id}`
                      )
                    }
                    className="rounded-lg bg-gray-100 p-2 text-gray-600 hover:bg-gray-200"
                    title="View"
                  >
                    <Eye size={16} />
                  </button>

                  <button
                    onClick={() =>
                      onDelete(employee._id)
                    }
                    className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;