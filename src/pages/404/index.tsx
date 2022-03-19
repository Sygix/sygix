import * as React from 'react';
import { RiAlarmWarningFill } from 'react-icons/ri';

import ArrowLink from '@/components/links/ArrowLink';
import Seo from '@/components/Seo';

export default function NotFoundPage() {
  return (
    <>
      <Seo templateTitle='Page Not Found' />
      <main className='ml-64 flex h-screen w-full items-center justify-center'>
        <div className='layout flex min-h-screen flex-col items-center justify-center text-center text-white'>
          <RiAlarmWarningFill
            size={60}
            className='drop-shadow-glow animate-flicker text-red-500'
          />
          <h1 className='mt-8 text-4xl md:text-6xl'>Page Not Found</h1>
          <ArrowLink className='mt-4 border-white md:text-lg' href='/'>
            Back to Home
          </ArrowLink>
        </div>
      </main>
    </>
  );
}
