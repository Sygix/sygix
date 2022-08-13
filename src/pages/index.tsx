import * as React from 'react';

import style from './index.module.css';

import clsxm from '@/lib/clsxm';

import NextImage from '@/components/NextImage';
import Seo from '@/components/Seo';

export default function HomePage() {
  return (
    <>
      <Seo />
      <div className='flex w-full flex-col'>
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
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
