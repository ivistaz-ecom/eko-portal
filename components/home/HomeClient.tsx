'use client';

import { useCallback, useState } from 'react';
import AccessibilityDrawer from '@/components/AccessibilityDrawer';
import HomeBehaviors from './HomeBehaviors';

/** Client-side extras for Home: interactions plus the existing accessibility drawer. */
export default function HomeClient({ language }: { language: string | null }) {
  const [a11y, setA11y] = useState(false);
  const open = useCallback(() => setA11y(true), []);
  return (
    <>
      <HomeBehaviors language={language} onA11y={open} />
      <AccessibilityDrawer open={a11y} onClose={() => setA11y(false)} />
    </>
  );
}
