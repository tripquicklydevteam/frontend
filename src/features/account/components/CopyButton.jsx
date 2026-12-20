import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import Icon from '@/components/ui/Icon/Icon';
import { toast } from '@/store/toastStore';
import { copyText } from '@/utils/clipboard';

// name: "Referral code" -> toast "Referral code copied."
export default function CopyButton({ text, name, className, children }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  const onClick = async () => {
    if (!(await copyText(text))) {
      toast('Please copy it manually.');
      return;
    }
    toast(`${name} copied.`);
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button type="button" className={clsx('btn', className)} onClick={onClick}>
      <Icon name={copied ? 'check' : 'copy'} />
      {copied ? 'Copied!' : children}
    </button>
  );
}
