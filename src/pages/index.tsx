import Image from 'next/image';
import * as React from 'react';

import style from './index.module.css';

import clsxm from '@/lib/clsxm';

import Seo from '@/components/Seo';

export default function HomePage() {
  return (
    <>
      <Seo />
      <main className='ml-64 flex h-screen w-full items-center justify-center overflow-hidden'>
        <div className='relative flex h-80 w-80 items-center justify-center'>
          <Image
            className={clsxm(style.logo)}
            layout='fill'
            src='/images/SygixLogoBW.svg'
            alt='logo Sygix'
          />
        </div>
      </main>
    </>
  );
}
