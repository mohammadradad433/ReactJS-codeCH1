function AppButton({ variant, disabled, children }) {
  return (
    <button
      disabled={disabled}
      className={
        variant === "primary"
          ? "btn btn-primary"
          : "btn btn-outline"
      }
    >
      {children}
    </button>
  );
}

export default AppButton;