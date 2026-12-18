import { X } from 'lucide-react';

export function Modal({ isOpen, onClose, title, children, footer }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="flex-between" style={{ marginBottom: '1rem' }}>
          <h3>{title}</h3>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            aria-label="Close modal"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>
        <div>{children}</div>
        {footer && (
          <div className="flex" style={{ justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.25rem' }}>
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export default Modal;
