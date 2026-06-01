import "./Modal.css";

export default function Modal({
  title,
  children,
  isOpen,
  onClose,
}) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-overlay">

      <div className="modal-content">

        <div className="modal-header">

          <h2>{title}</h2>

          <button onClick={onClose}>
            ×
          </button>

        </div>

        <div className="modal-body">
          {children}
        </div>

      </div>

    </div>
  );
}