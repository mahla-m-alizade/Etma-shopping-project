const Modal = ({ children, handleOpen }) => {
  return (
    <>
      <div id="overlay" onClick={handleOpen}></div>
      {children}
    </>
  );
};

export default Modal;
