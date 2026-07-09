'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import ScrollExpandMedia from '@/components/ui/scroll-expansion-hero';
import LandingSections from '@/components/landing-sections';

export default function HomePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className='min-h-screen'>
      <header className='pointer-events-none fixed inset-x-0 top-0 z-50'>
        <div className='mx-auto flex w-[min(100%-2rem,1180px)] items-center justify-between py-4'>
          <a href='#' className='pointer-events-auto'>
            <Image
              src='/assets/logo.png'
              alt='مُنجز'
              width={120}
              height={48}
              className='rounded-xl shadow-lg shadow-black/30'
              style={{ width: 'auto', height: '3rem' }}
              priority
            />
          </a>
          <nav className='pointer-events-auto hidden items-center gap-6 rounded-full border border-white/20 bg-black/35 px-5 py-2 text-sm font-bold text-white backdrop-blur-md md:flex'>
            <a href='#about' className='hover:text-red-200'>
              عن المنصة
            </a>
            <a href='#services' className='hover:text-red-200'>
              الخدمات
            </a>
            <a href='#how' className='hover:text-red-200'>
              كيف يعمل
            </a>
            <a href='#download' className='rounded-full bg-[#DC143C] px-4 py-1.5 hover:bg-[#B22222]'>
              حمّل التطبيق
            </a>
          </nav>
        </div>
      </header>

      <ScrollExpandMedia
        mediaType='video'
        mediaSrc='/assets/hero-video.mp4'
        posterSrc='/assets/hero-bg.png'
        bgImageSrc='/assets/hero-bg.png'
        title='كل خدماتك'
        date='مُنجز'
        scrollToExpand='مرّر للتوسيع'
      >
        <LandingSections />
      </ScrollExpandMedia>
    </div>
  );
}
