// src\components\BuyMeACoffee.tsx

'use client';

import Link from 'next/link';
import { SiBuymeacoffee } from 'react-icons/si';
import { motion } from 'framer-motion';

function CoffeeButton() {
  return (
    <div className="flex justify-center gap-4 mb-4">
      <motion.div
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.99 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        <Link
          href="https://www.buymeacoffee.com/iistw22788"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 no-underline w-max px-4 py-1.5 bg-primary rounded-full font-cookie hover:bg-primary/90 transition duration-150 text-white"
        >
          <SiBuymeacoffee />
          Buy me a coffee
        </Link>
      </motion.div>
    </div>
  );
}

export default CoffeeButton;
