const FooterManuItem = ({ icon, title, onClick }) => {
  return (
    <div
      className="w-1/4 text-center flex flex-col justify-center items-center gap-2 cursor-pointer"
      onClick={onClick}
    >
      <div className="w-[25px] h-[20px]">{icon}</div>
      <p className="text-xs">{title}</p>
    </div>
  );
};

export default FooterManuItem;
