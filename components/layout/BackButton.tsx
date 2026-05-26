'use client';

// components/layout/BackButton.tsx
// No functional changes — logic was correct.
// CHANGES: TypeScript, moved to layout/ directory.

import { useRouter } from 'next/navigation';
import { TbArrowNarrowLeft } from 'react-icons/tb';

export function BackButton() {
  const router = useRouter();

  const handleBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      router.push('/');
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      className="back-btn"
      aria-label="Go back to previous page"
    >
      <TbArrowNarrowLeft aria-hidden="true" />
      <span>Go Back</span>
    </button>
  );
}

export default BackButton;
