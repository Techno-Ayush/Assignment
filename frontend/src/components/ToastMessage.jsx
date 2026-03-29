export function ToastMessage({ message, type }) {
  if (!message) {
    return null;
  }

  return <div className={`toast ${type === "error" ? "error-toast" : "success-toast"}`}>{message}</div>;
}
