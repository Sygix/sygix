import React from 'react';
import { FiMessageSquare, FiX } from 'react-icons/fi';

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
          <FiX className='absolute h-6 w-6 text-white' />
        ) : (
          <FiMessageSquare className='absolute h-6 w-6 text-white' />
        )}
      </button>
    </div>
  );
}

export default WidgetButton;
