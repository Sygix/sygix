import Link from 'next/link';
import React from 'react';
import { FaDiscord, FaTelegramPlane } from 'react-icons/fa';

function Sidebar() {
  return (
    <>
      <aside
        className='fixed left-0 top-0 h-screen w-64 shadow-lg'
        aria-label='Sidebar'
      >
        <div className='flex h-full flex-col justify-between overflow-y-auto bg-primary-500 py-4 px-3'>
          <div>
            <p className='p-2 text-center text-white'>
              Sygix - FullStack Developer
            </p>
            <hr className='my-2' />
            <ul className='space-y-2'>
              <li>
                <Link href='/discord'>
                  <a className='flex items-center rounded-lg p-2 text-white transition duration-300 hover:bg-primary-600'>
                    <FaDiscord className='h-6 w-6 text-white' />
                    <span className='ml-3'>Discord</span>
                  </a>
                </Link>
              </li>
              <li>
                <Link href='https://telegram.me/Sygix'>
                  <a className='flex items-center rounded-lg p-2 text-white transition duration-300 hover:bg-primary-600'>
                    <FaTelegramPlane className='h-6 w-6 text-white' />
                    <span className='ml-3'>Telegram</span>
                  </a>
                </Link>
              </li>
            </ul>
          </div>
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
