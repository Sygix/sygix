import { motion } from 'framer-motion';
import Image from 'next/image';
import * as React from 'react';

import style from './Layout.module.css';

import clsxm from '@/lib/clsxm';

import WidgetButton from '@/components/contact/WidgetButton';
import Sidebar from '@/components/layout/Sidebar';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div
        className={clsxm(
          'flex flex-col overflow-hidden',
          style.animatedBgGradient
        )}
      >
        <Sidebar></Sidebar>
        <motion.div
          className='relative z-10 flex h-28 w-full items-center justify-center'
          drag
          dragSnapToOrigin={true}
          whileDrag={{ scale: 3 }}
          dragConstraints={{
            top: 0,
            left: -200,
            right: 200,
            bottom: 500,
          }}
        >
          <Image
            onDragStart={(e) => {
              e.preventDefault();
            }}
            className={clsxm(
              style.logo,
              'cursor-grab shadow-black drop-shadow-lg'
            )}
            layout='fill'
            src='/images/SygixLogoBW.svg'
            alt='logo Sygix'
          />
        </motion.div>
        <main className='flex w-full'>{children}</main>
        <WidgetButton />
      </div>
    </>
  );
}
