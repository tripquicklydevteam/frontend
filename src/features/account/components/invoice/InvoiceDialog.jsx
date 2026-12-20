import { useRef } from 'react';
import Dialog from '@/components/ui/Dialog/Dialog';
import Icon from '@/components/ui/Icon/Icon';
import { toast } from '@/store/toastStore';
import invoiceCss from './invoice.css?raw';

// Invoice preview. "Download" opens the browser's print window (Save as PDF).
// TODO (API): link to the real PDF invoice instead.
export default function InvoiceDialog({ title, onClose, children }) {
  const docRef = useRef(null);

  const print = () => {
    const page = window.open('', '_blank');
    if (!page) {
      toast('Please allow pop-ups to download the invoice.');
      return;
    }
    const { document: doc } = page;
    doc.write('<!DOCTYPE html><html><head></head><body></body></html>');
    doc.title = title;
    const base = doc.createElement('base');
    base.href = window.location.origin;
    const style = doc.createElement('style');
    style.textContent = `body { margin: 0; padding: 30px; } ${invoiceCss}`;
    doc.head.append(base, style);
    doc.body.append(doc.importNode(docRef.current, true));
    doc.close();
    // print once the logo is loaded
    const logo = doc.querySelector('img');
    const ready = logo.decode ? logo.decode().catch(() => {}) : Promise.resolve();
    ready.then(() => page.print());
  };

  return (
    <Dialog
      className="acc-dialog invoice-dialog"
      aria-labelledby="inv-title"
      onClose={onClose}
    >
      <div className="invoice-bar">
        <strong id="inv-title">{title}</strong>
        <div>
          <button type="button" className="btn btn-primary btn-sm" onClick={print}>
            <Icon name="download" />
            Download
          </button>
          <button type="button" className="btn btn-outline btn-sm" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
      <style>{invoiceCss}</style>
      <div className="invoice-doc" ref={docRef}>
        {children}
      </div>
    </Dialog>
  );
}
