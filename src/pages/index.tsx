import Image from 'next/image';
import * as React from 'react';

import styles from './index.module.css';

import WidgetButton from '@/components/contact/WidgetButton';
import Seo from '@/components/Seo';

export default function HomePage() {
  return (
    <>
      <Seo />
      <main
        className={
          styles.main + ' flex h-screen w-screen items-center justify-center'
        }
      >
        <Image
          className={styles.logo}
          layout='fill'
          src='/images/SygixLogoBW.svg'
          alt='logo Sygix'
        />
        <WidgetButton />
      </main>
    </>
  );
}
