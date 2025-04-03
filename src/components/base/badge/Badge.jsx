const Badge = ({ title, BadgeColor }) => {
  return (
    <span
      className={`w-full inline-flex items-center justify-center rounded-md ring-2 ring-inset  ${BadgeColor}`}
    >
      {title}
    </span>
  );
};

export default Badge;
