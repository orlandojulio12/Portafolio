import { Root as Dialog, DialogPortal, DialogOverlay, DialogContent, DialogTitle, DialogDescription, DialogClose } from '@animate-ui/react/primitives/radix-ui/dialog';
import { FaTimes } from 'react-icons/fa';

const Modal = ({ open, onClose, title, description, children }) => (
  <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
    <DialogPortal>
      <DialogOverlay className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm" />
      <DialogContent from="bottom" className="card fixed inset-x-3 top-[5vh] z-50 mx-auto max-h-[90vh] max-w-3xl overflow-y-auto p-6 shadow-2xl sm:p-8">
        <DialogClose aria-label="Cerrar" className="float-right -mr-2 -mt-2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-muted hover:text-text">
          <FaTimes aria-hidden="true" />
        </DialogClose>
        <DialogTitle className="font-display text-2xl font-bold">{title}</DialogTitle>
        <DialogDescription className="mt-2 text-muted">{description}</DialogDescription>
        {children}
      </DialogContent>
    </DialogPortal>
  </Dialog>
);

export default Modal;
