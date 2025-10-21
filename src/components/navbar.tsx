"use client";
import Link from 'next/link';
import styles from '@/components/ui/button-55.module.css';

export function Navbar() {
  return (
    <nav className="w-full py-4 px-6 bg-white dark:bg-gray-800 shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">
          Color Picker
        </Link>
        <button 
          className={styles.button55}
          onClick={() => console.log('Button clicked')}
        >
          Get Started
        </button>
      </div>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Neucha&display=swap');
      `}</style>
    </nav>
  );
}
