'use client';

import { signOut } from 'next-auth/react';

const ButtonLogout = () => {
  return (
    <button 
      onClick={() => signOut()} 
      className='bg-red-500/80 hover:bg-red-500 text-white font-semibold text-sm px-5 py-2 rounded-lg transition-all shadow-md'
    >
      Logout
    </button>
  );
};

export default ButtonLogout;