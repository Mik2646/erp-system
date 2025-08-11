'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Loading() {
  return (
    <div className="flex items-center justify-center h-screen bg-black">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="flex flex-col items-center"
      >
        <Image src="/logo.png" alt="Logo" width={120} height={120} />
        <motion.p
          className="text-cyan-300 mt-4 text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1.5 }}
        >
          Tech Sparks Internet
        </motion.p>
      </motion.div>
    </div>
  );
}
