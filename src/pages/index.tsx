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

      {/*<div className='flex w-full flex-col'>
        <h2 className='my-6 text-center text-4xl uppercase text-white shadow-black drop-shadow-lg'>
          Some of my work
        </h2>
        <div className='flex w-full flex-col text-white lg:h-[54rem] lg:flex-row'>
          <div
            className={clsxm(
              style.project,
              'relative flex items-center justify-center p-12 text-center lg:h-full lg:w-1/3'
            )}
          >
            <NextImage
              className={clsxm(style.bg)}
              layout='fill'
              objectFit='contain'
              objectPosition='center'
              src='/images/laboratoire-isatis-logo.svg'
              alt='logo du laboratoire isatis'
            />
            <div className='relative'>
              <h3 className='mb-6 shadow-black drop-shadow-lg'>
                Laboratoire ISATIS
              </h3>
              <p>
                This project works under PHP using WordPress and uses JavaScript
                libraries such as jQuery and OwlCarousel.
              </p>
              <div className='my-6 inline-grid grid-cols-2 gap-6 sm:grid-cols-3'>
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
                <div
                  className={clsxm(
                    style.techSVGContainer,
                    'col-span-2 sm:col-span-1'
                  )}
                >
                  <NextImage
                    className={style.techSVG}
                    width={160}
                    height={160}
                    src='/svg/jquery.svg'
                    alt='logo jQuery'
                  />
                </div>
              </div>
            </div>
          </div>
          <div
            className={clsxm(
              style.project,
              'relative flex items-center justify-center p-12 text-center lg:h-full lg:w-1/3'
            )}
          >
            <NextImage
              className={clsxm(style.bg)}
              layout='fill'
              objectFit='cover'
              objectPosition='center'
              src='/images/zouina-cheval-bg.png'
              alt='logo Zouina cheval'
            />
            <div className='relative'>
              <h3 className='mb-6 shadow-black drop-shadow-lg'>
                Zouina Cheval
              </h3>
              <p>
                This is another PHP + WordPress website using multiple WordPress
                plugins and custom CSS.
              </p>
              <div className='my-6 inline-grid grid-cols-2 gap-6'>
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
          </div>
          <div
            className={clsxm(
              style.project,
              'relative flex items-center justify-center p-12 text-center lg:h-full lg:w-1/3'
            )}
          >
            <NextImage
              className={clsxm(style.bg)}
              layout='fill'
              objectFit='cover'
              objectPosition='center'
              src='/images/quad-attitude-essaouira-bg.png'
              alt='logo Quad Attitude'
            />
            <div className='relative'>
              <h3 className='mb-6 shadow-black drop-shadow-lg'>
                Quad Attitude Essaouira
              </h3>
              <p>
                Quad Attitude Essaouira uses the same base as Zouina Cheval
                website extended with e-commerce capabilities.
              </p>
              <div className='my-6 inline-grid grid-cols-2 grid-rows-2 gap-6'>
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
                <div className={clsxm(style.techSVGContainer, 'col-span-2')}>
                  <NextImage
                    className={clsxm(style.techSVG, '!w-32')}
                    width={696}
                    height={160}
                    src='/svg/woocommerce.svg'
                    alt='logo Woocommerce'
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>*/}
    </>
  );
}
