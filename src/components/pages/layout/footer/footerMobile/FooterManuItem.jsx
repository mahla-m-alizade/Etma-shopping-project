import './fade-shadow-hover.css';
const FooterManuItem = ({ icon, title, onClick }) => {
  return (
    <button
      className="w-1/4 text-center h-full fade-shadow-hover p-0 focus:text-colorIconHigh text-colorIcon flex flex-col justify-center items-center gap-4 cursor-pointer"
      onClick={onClick}
    >
      <div className="w-[25px] h-[10px] ">{icon}</div>
      <p className="text-xs ">{title}</p>
    </button>
  );
};

export default FooterManuItem;
