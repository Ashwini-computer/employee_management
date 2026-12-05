const StatCard = ({
  title,
  value,
  icon: Icon,
  iconBg,
  iconColor
}) => {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">
            {title}
          </p>

          <h3 className="mt-2 text-3xl font-bold text-gray-800">
            {value}
          </h3>
        </div>

        <div
          className={`rounded-xl p-3 ${iconBg}`}
        >
          <Icon
            size={25}
            className={iconColor}
          />
        </div>
      </div>
    </div>
  );
};

export default StatCard;