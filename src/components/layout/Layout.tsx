import * as React from 'react';

import style from './Layout.module.css';

import clsxm from '@/lib/clsxm';

import WidgetButton from '@/components/contact/WidgetButton';
import Sidebar from '@/components/layout/Sidebar';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className={clsxm('flex', style.animatedBgGradient)}>
        <Sidebar></Sidebar>
        <main className='flex h-screen w-full items-center justify-center overflow-hidden'>
          {children}
        </main>
        <WidgetButton />
      </div>
    </>
  );
}
