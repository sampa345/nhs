'use client';

import Link from 'next/link';
import { useSyncExternalStore } from 'react';

const emptySubscribe = () => () => {};

const EMAIL_CHAR_CODES = [
  104, 101, 108, 108, 111, 64, 110, 104, 115, 115, 116, 97, 102, 102, 99, 97,
  108, 99, 117, 108, 97, 116, 111, 114, 115, 46, 99, 111, 46, 117, 107,
];

function decodeEmail() {
  return String.fromCharCode(...EMAIL_CHAR_CODES);
}

export function ObfuscatedEmail({
  className = 'font-semibold text-[#0074BA] hover:underline',
  fallbackLabel = 'our Contact form',
}: {
  className?: string;
  fallbackLabel?: string;
}) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!isClient) {
    return (
      <Link href="/contact/" className={className}>
        {fallbackLabel}
      </Link>
    );
  }

  const address = decodeEmail();
  return (
    <a href={`mailto:${address}`} className={className}>
      {address}
    </a>
  );
}
