import { useEffect } from "react";
import { createPortal } from "react-dom";
import PropTypes from "prop-types";

export default function Modal({ open, onClose, children }) {
  useEffect(() => {
    const onEsc = (e) => e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [onClose]);

  if (!open) return null;

  return createPortal(
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal">
        <button className="icon-btn" onClick={onClose} aria-label="close">
          ×
        </button>
        {children}
      </div>
    </div>,
    document.getElementById("modal-root") || document.body
  );
}

Modal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
};
