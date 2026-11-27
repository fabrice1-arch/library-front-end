function LibraryButton({ buttonLabel, buttonAction, onClickButton, onClick }) {
  const handleClick = buttonAction || onClickButton || onClick;
  return (
    <button type="button" onClick={handleClick}>
      {buttonLabel}
    </button>
  );
}

export default LibraryButton;
