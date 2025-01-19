const FooterManuItem = ({ icon, title, onClick }) => {
  return (
    <div
      className="w-1/4 text-center flex flex-col justify-center items-center gap-4 cursor-pointer"
      onClick={onClick}
    >
      <div className="w-[25px] h-[10px] text-white">{icon}</div>
      <p className="text-xs text-white">{title}</p>
    </div>
  );
};

export default FooterManuItem;
