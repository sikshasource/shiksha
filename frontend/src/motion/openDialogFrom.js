// Some browsers keep pointer-activated buttons out of the focus order.
// Establish the trigger as the native dialog's focus return point.
export default function openDialogFrom(event, open) {
  event.currentTarget.focus({ preventScroll: true });
  open();
}
