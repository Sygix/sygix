import React from 'react';

import Form from '@/components/contact/Form';

function WidgetButton() {
  const [openContactForm, setOpenContactForm] = React.useState(false);
  const openWidget = () => setOpenContactForm(!openContactForm);

  return (
    <div className='fixed right-5 bottom-5 z-40 flex flex-col items-end sm:max-h-full'>
      {openContactForm && <Form openWidget={openWidget} />}
      <button
        onClick={openWidget}
        className={`${
          openContactForm ? '' : 'animate-bounce'
        } flex h-14 w-14 items-center justify-center rounded-full bg-indigo-500 shadow-lg transition duration-300 hover:bg-indigo-600 focus:bg-indigo-600 focus:outline-none`}
      >
        {openContactForm ? (
          <svg
            className='absolute h-6 w-6 text-white'
            xmlns='http://www.w3.org/2000/svg'
            width='16'
            height='16'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
          >
            <line x1='18' y1='6' x2='6' y2='18'></line>
            <line x1='6' y1='6' x2='18' y2='18'></line>
          </svg>
        ) : (
          <svg
            className='absolute h-6 w-6 text-white'
            xmlns='http://www.w3.org/2000/svg'
            width='16'
            height='16'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
          >
            <path d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z'></path>
          </svg>
        )}
      </button>
    </div>
  );
}

export default WidgetButton;
