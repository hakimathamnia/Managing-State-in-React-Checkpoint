import React, { useEffect } from 'react';

// ConfirmDialog: confirmation window displayed before deleting a task.
const ConfirmDialog = ({ title, message, onConfirm, onCancel }) => {
  // Close the window with the Escape key.
  // The returned function removes the listener when the window is closed.
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onCancel]);

  return (
    // A click on the dark background cancels
    <div className="overlay" onClick={onCancel}>
      <div
        className="dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        aria-describedby="dialog-message"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="dialog-title">{title}</h2>
        <p id="dialog-message">{message}</p>
        <div className="form-buttons">
          {/* Cancel has the focus first, to avoid deleting by mistake */}
          <button type="button" className="btn btn-secondary" onClick={onCancel} autoFocus>
            Cancel
          </button>
          <button type="button" className="btn btn-danger" onClick={onConfirm}>
            Yes, delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
