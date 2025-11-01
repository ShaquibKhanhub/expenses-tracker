import React, { useEffect, useState } from 'react'
import { GoSun } from "react-icons/go";
import { CiDark } from "react-icons/ci";

export default function ThemeToggle(){
  const [mode, setMode] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    return localStorage.getItem('theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  });

  useEffect(() => {
    const root = document.documentElement;
    if(mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', mode);
  }, [mode]);

  return (
    <button
      onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}
      className="px-3 py-1 rounded-md  hover:bg-gray-100 dark:hover:bg-slate-700 dark:text-slate-100"
    >
      {mode === 'dark' ? <GoSun size={22} /> : <CiDark size={22} />}
    </button>
  )
}