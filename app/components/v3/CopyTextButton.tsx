'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyTextButtonProps {
  text: string;
  buttonLabel?: string;
}

export function CopyTextButton({ text, buttonLabel = 'Copy text' }: CopyTextButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'blocked'>('idle');

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('copied');
    } catch {
      setStatus('blocked');
    }
  }

  return (
    <div className="copy-question">
      <button type="button" onClick={handleCopy}>
        {status === 'copied' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        {buttonLabel}
      </button>
      <span role="status">
        {status === 'copied' ? 'Copied' : status === 'blocked' ? 'Select the text above and copy it manually.' : ''}
      </span>
    </div>
  );
}
