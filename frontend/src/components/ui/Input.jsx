import "./Input.css";

export default function Input({
  placeholder,
  value,
  onChange,
  type = "text",
}) {
  return (
    <input
      className="custom-input"
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  );
}