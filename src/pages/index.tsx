import { motion, Variants } from 'framer-motion';
import Link from 'next/link';
import * as React from 'react';

import style from './index.module.css';

import clsxm from '@/lib/clsxm';

import NextImage from '@/components/NextImage';
import Seo from '@/components/Seo';

const mockupVariants: Variants = {
  offscreen: {
    y: 300,
  },
  onscreen: {
    y: 0,
    transition: {
      type: 'spring',
      bounce: 0.4,
      duration: 0.8,
    },
  },
};

export default function HomePage() {
  return (
    <>
      <Seo />

      <div className='flex w-full flex-col items-center'>
        <p className={style.presentation}>
          <span>I&apos;m Sygix</span>, a full stack web Developer. I love
          building awsome website/app and discovering new tech (currently onto
          web3 🤙). Usually, I use tools like <span>React, NextJS</span> and
          Angular, but currently I&apos;ve only done PHP and WordPress public
          projects.
        </p>

        {/*Bobines et Mélusine project*/}
        <motion.div
          className={style.projectContainer}
          initial='offscreen'
          whileInView='onscreen'
          viewport={{ once: true, amount: 0.8 }}
        >
          <motion.figure
            className={clsxm(style.projectMockupBg, 'bg-bobinesetmelusine/40')}
            variants={mockupVariants}
          >
            <Link href='https://www.bobinesetmelusine.fr/'>
              <a>
                <NextImage
                  className={style.projectMockup}
                  layout='responsive'
                  width={1902}
                  height={1002}
                  src='/images/bobines-et-melusine-mockup.png'
                  alt='screenshot of Bobines et Mélusine website'
                />
              </a>
            </Link>
          </motion.figure>

          <div className={style.projectDescContainer}>
            <h3 className={style.projectTitle}>Bobines et Mélusine</h3>
            <time className={style.projectTime} dateTime='2022'>
              2022
            </time>

            <div className={style.projectTech}>
              <NextImage
                className={style.techSVG}
                width={160}
                height={160}
                src='/svg/php.svg'
                alt='logo PHP'
              />
              <NextImage
                className={style.techSVG}
                width={160}
                height={160}
                src='/svg/wordpress.svg'
                alt='logo Wordpress'
              />
              <NextImage
                className={clsxm(style.techSVG, '!w-32')}
                width={696}
                height={160}
                src='/svg/woocommerce.svg'
                alt='logo Woocommerce'
              />
              <NextImage
                className={style.techSVG}
                width={160}
                height={160}
                src='/svg/tailwindcss.svg'
                alt='logo TailwindCSS'
              />
            </div>
          </div>
        </motion.div>

        {/*Quad Attitude project*/}
        <motion.div
          className={style.projectContainer}
          initial='offscreen'
          whileInView='onscreen'
          viewport={{ once: true, amount: 0.8 }}
        >
          <motion.figure
            className={clsxm(style.projectMockupBg, 'bg-quadAttitude/40')}
            variants={mockupVariants}
          >
            <Link href='https://www.quad-attitude-essaouira.com/'>
              <a>
                <NextImage
                  className={style.projectMockup}
                  layout='responsive'
                  width={1901}
                  height={1000}
                  src='/images/quad-attitude-essaouira-mockup.png'
                  alt='screenshot of Quad Attitude website'
                />
              </a>
            </Link>
          </motion.figure>

          <div className={style.projectDescContainer}>
            <h3 className={style.projectTitle}>Quad Attitude Essaouira</h3>
            <time className={style.projectTime} dateTime='2022'>
              2022
            </time>

            <div className={style.projectTech}>
              <NextImage
                className={style.techSVG}
                width={160}
                height={160}
                src='/svg/php.svg'
                alt='logo PHP'
              />
              <NextImage
                className={style.techSVG}
                width={160}
                height={160}
                src='/svg/wordpress.svg'
                alt='logo Wordpress'
              />
              <NextImage
                className={clsxm(style.techSVG, '!w-32')}
                width={696}
                height={160}
                src='/svg/woocommerce.svg'
                alt='logo Woocommerce'
              />
            </div>
          </div>
        </motion.div>

        {/*Zouina Cheval project*/}
        <motion.div
          className={style.projectContainer}
          initial='offscreen'
          whileInView='onscreen'
          viewport={{ once: true, amount: 0.8 }}
        >
          <motion.figure
            className={clsxm(style.projectMockupBg, 'bg-quadAttitude/40')}
            variants={mockupVariants}
          >
            <Link href='https://zouina-cheval.com/'>
              <a>
                <NextImage
                  className={style.projectMockup}
                  layout='responsive'
                  width={1902}
                  height={1003}
                  src='/images/zouina-cheval-mockup.png'
                  alt='screenshot of Zouina Cheval website'
                />
              </a>
            </Link>
          </motion.figure>

          <div className={style.projectDescContainer}>
            <h3 className={style.projectTitle}>Zouina Cheval</h3>
            <time className={style.projectTime} dateTime='2022'>
              2022
            </time>

            <div className={style.projectTech}>
              <NextImage
                className={style.techSVG}
                width={160}
                height={160}
                src='/svg/php.svg'
                alt='logo PHP'
              />
              <NextImage
                className={style.techSVG}
                width={160}
                height={160}
                src='/svg/wordpress.svg'
                alt='logo Wordpress'
              />
            </div>
          </div>
        </motion.div>

        {/*Isatis Laboratory project*/}
        <motion.div
          className={style.projectContainer}
          initial='offscreen'
          whileInView='onscreen'
          viewport={{ once: true, amount: 0.8 }}
        >
          <motion.figure
            className={clsxm(style.projectMockupBg, 'bg-isatis/40')}
            variants={mockupVariants}
          >
            <Link href='https://laboratoire-isatis.com/'>
              <a>
                <NextImage
                  className={style.projectMockup}
                  layout='responsive'
                  width={1901}
                  height={1003}
                  src='/images/laboratoire-isatis-mockup.png'
                  alt='screenshot of Isatis Laboratory website'
                />
              </a>
            </Link>
          </motion.figure>

          <div className={style.projectDescContainer}>
            <h3 className={style.projectTitle}>Isatis Laboratory</h3>
            <time className={style.projectTime} dateTime='2021'>
              2021
            </time>

            <div className={style.projectTech}>
              <NextImage
                className={style.techSVG}
                width={160}
                height={160}
                src='/svg/php.svg'
                alt='logo PHP'
              />
              <NextImage
                className={style.techSVG}
                width={160}
                height={160}
                src='/svg/wordpress.svg'
                alt='logo Wordpress'
              />
              <NextImage
                className={style.techSVG}
                width={160}
                height={160}
                src='/svg/jquery.svg'
                alt='logo jQuery'
              />
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
}
