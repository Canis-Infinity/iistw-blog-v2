// src\components\BuyMeACoffee.tsx

'use client';

import Link from 'next/link';
import { SiBuymeacoffee } from 'react-icons/si';

function CoffeeButton() {
  return (
    <div className="flex justify-center gap-4 mb-4">
      <Link
        href="https://www.buymeacoffee.com/iistw22788"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1 no-underline w-max px-4 py-1.5 bg-primary rounded-full font-cookie hover:bg-primary/90 transition duration-150"
      >
        <SiBuymeacoffee />
        Buy me a coffee
      </Link>
    </div>
  );
}

export default CoffeeButton;
