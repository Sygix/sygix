import React from 'react';
import { FiMessageSquare, FiX } from 'react-icons/fi';

import Form from '@/components/contact/Form';

function WidgetButton() {
  const [openContactForm, setOpenContactForm] = React.useState(false);
  const openWidget = () => setOpenContactForm(!openContactForm);

  return (
    <div className='fixed right-5 bottom-5 z-30 flex flex-col items-end sm:max-h-full'>
      {openContactForm && <Form openWidget={openWidget} />}
      <button
        onClick={openWidget}
        className={`${
          openContactForm ? '' : 'lg:animate-bounce'
        } flex h-14 w-14 items-center justify-center rounded-full bg-neutral-700/30 shadow-lg backdrop-blur-lg transition duration-300 hover:bg-neutral-700/90 focus:bg-neutral-700/90 focus:outline-none`}
      >
        {openContactForm ? (
          <FiX className='h-6 w-6 text-white' />
        ) : (
          <FiMessageSquare className='h-6 w-6 text-white' />
        )}
      </button>
    </div>
  );
}

export default WidgetButton;
