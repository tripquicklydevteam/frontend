import clsx from 'clsx';
import Icon from '@/components/ui/Icon/Icon';
import Dialog from './Dialog';

// Yes / No question. children: the text. danger: red version (cancel, delete)
export default function ConfirmDialog({
  icon = 'question',
  title,
  children,
  yes = 'Yes',
  no = 'No, go back',
  danger,
  onYes,
  onClose,
}) {
  return (
    <Dialog
      className={clsx('acc-dialog', danger && 'is-danger')}
      aria-labelledby="dlg-title"
      onClose={onClose}
    >
      <div className="dialog-icon">
        <Icon name={icon} />
      </div>
      <h2 id="dlg-title">{title}</h2>
      <p className="dialog-text">{children}</p>
      <div className="dialog-actions">
        <button type="button" className="btn btn-outline dlg-no" onClick={onClose}>
          {no}
        </button>
        <button
          type="button"
          className={clsx('btn', danger ? 'btn-danger' : 'btn-primary', 'dlg-yes')}
          onClick={() => {
            onClose();
            onYes();
          }}
        >
          {yes}
        </button>
      </div>
    </Dialog>
  );
}
