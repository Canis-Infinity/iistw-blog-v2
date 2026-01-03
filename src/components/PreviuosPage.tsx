// src\components\PreviuosPage.tsx

'use client';

import type { FC } from 'react';
import { useSyncExternalStore } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/Button';
import { RiArrowLeftLine } from 'react-icons/ri';

function useIsClient(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,  // client
    () => false  // server
  );
}

const PreviuosPage: FC = () => {
  const isClient = useIsClient();

  const router = useRouter();

  const handleHistoryBack = () => {
    router.back();
  };

  if (!isClient) return null;

  return (
    <Button
      isIconType={true}
      onClick={handleHistoryBack}
      icon={<RiArrowLeftLine />}
    />
  );
};

export default PreviuosPage;
