import { useEffect, useRef } from "react";

export default function Dialog({ open, onClose, closeOnEscape = true, dismissOnBackdrop = false, className = "", children, ...props }) {
  const dialog = useRef(null);

  useEffect(() => {
    const element = dialog.current;
    if (open) element.showModal();
    return () => {
      if (element.open) element.close();
    };
  }, [open]);

  return (
    <dialog
      ref={dialog}
      className={`ui-dialog ${className}`}
      onCancel={(event) => {
        event.preventDefault();
        if (closeOnEscape) onClose();
      }}
      onClick={(event) => {
        if (!dismissOnBackdrop || event.target !== event.currentTarget) return;
        const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) onClose();
      }}
      {...props}
    >
      {children}
    </dialog>
  );
}
