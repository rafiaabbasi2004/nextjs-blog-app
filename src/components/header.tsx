import { getCurrentUser } from '@/lib/session';
import Link from 'next/link';
import ButtonLogout from './button-logout';

const Header = async () => {
  const user = await getCurrentUser();

  return (
    <header className='bg-black/20 backdrop-blur-md border-b border-white/10 px-10 py-5'>
      <nav className='flex flex-row justify-around  items-center max-w-7xl mx-auto h-16'>
        <Link href='/' className='text-white ml-10 text-2xl font-bold hover:text-white/80 transition-colors '>
          My Blogs
        </Link>

        <ul className='flex flex-row gap-10 items-center'>
          <li>
            <Link href='/blog' className='text-white/80 hover:text-white font-medium text-base px-4 py-2 rounded-lg hover:bg-white/10 transition-all'>
              Blogs
            </Link>
          </li>
          {user?.name ? (
            <li className='flex items-center space-x-4'>
              <span className='text-white/80 text-sm'>{user.name}</span>
              <ButtonLogout />
            </li>
          ) : (
            <li>
              <Link
                href='/signin'
                className='hover:bg-white text-white-800 font-semibold text-base px-6 py-6 rounded-lg transition-all shadow-md'
              >
                Login
              </Link>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default Header;