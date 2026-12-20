import { useEffect, useRef, useState } from 'react';
import { copyText } from '@/utils/clipboard';

// const [message, share] = useShare(); share({ title, text, url })
// Opens the phone's share sheet, or copies the link and shows a message for 3 seconds.
export function useShare() {
  const [message, setMessage] = useState('');
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  const share = async (data) => {
    if (navigator.share) {
      navigator.share(data).catch(() => {}); // closed by the user
      return;
    }
    const copied = await copyText(data.url);
    setMessage(copied ? 'Link copied to clipboard' : `Copy this link: ${data.url}`);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(''), 3000);
  };

  return [message, share];
}
