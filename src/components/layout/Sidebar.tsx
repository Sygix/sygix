import Link from 'next/link';
import React, { useEffect, useRef } from 'react';
import { FaBars, FaDiscord, FaHome, FaTelegramPlane } from 'react-icons/fa';

function Sidebar() {
  const sidebar = useRef(null);
  const [sidebarState, setSidebarState] = React.useState(false);

  useEffect(() => {
    if (!sidebarState) return;
    function handleClick(event: MouseEvent) {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      if (sidebar.current && !sidebar.current.contains(event.target)) {
        setSidebarState(false);
      }
    }
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [sidebarState]);

  return (
    <>
      <div
        className={`${sidebarState ? 'hidden' : ''} fixed left-5 top-5 z-40`}
      >
        <button
          onClick={() => setSidebarState(!sidebarState)}
          className='flex h-14 w-14 items-center justify-center rounded-full bg-neutral-700 shadow-lg transition duration-300 hover:bg-neutral-600 focus:bg-neutral-600 focus:outline-none'
        >
          <FaBars className='h-6 w-6 text-white' />
        </button>
      </div>
      <aside
        ref={sidebar}
        className={`${
          !sidebarState ? 'hidden' : ''
        } fixed left-0 top-0 z-40 h-full min-h-screen w-64 shrink-0 shadow-lg`}
        aria-label='Sidebar'
      >
        <div className='flex min-h-screen flex-col justify-between overflow-y-auto bg-neutral-700 py-4 px-4'>
          <nav>
            <p className='p-2 text-center text-white'>
              Sygix - FullStack Developer
            </p>
            <hr className='my-2' />
            <ul className='space-y-2'>
              <li>
                <Link href='/'>
                  <a className='flex items-center rounded-lg p-2 text-white transition duration-300 hover:bg-neutral-600'>
                    <FaHome className='h-6 w-6 text-white' />
                    <span className='ml-3'>Home</span>
                  </a>
                </Link>
              </li>
              <li>
                <Link href='/discord'>
                  <a className='flex items-center rounded-lg p-2 text-white transition duration-300 hover:bg-neutral-600'>
                    <FaDiscord className='h-6 w-6 text-white' />
                    <span className='ml-3'>Discord</span>
                  </a>
                </Link>
              </li>
              <li>
                <Link href='https://telegram.me/Sygix'>
                  <a className='flex items-center rounded-lg p-2 text-white transition duration-300 hover:bg-neutral-600'>
                    <FaTelegramPlane className='h-6 w-6 text-white' />
                    <span className='ml-3'>Telegram</span>
                  </a>
                </Link>
              </li>
            </ul>
          </nav>
          <div>
            <hr className='my-2' />
            <p className='p-2 text-center text-xs text-white'>
              Made with ❤ by Sygix © 2022
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
