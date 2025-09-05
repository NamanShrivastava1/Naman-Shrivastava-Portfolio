export default function Button({ children, className = "", ...props }) {
  return (
    <button {...props} className={`nes-btn ${className}`}>
      {children}
    </button>
  );
}
