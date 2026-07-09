'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { ShieldCheck, Zap, MapPin, Download } from 'lucide-react';
import ScrollExpandMedia from '@/components/ui/scroll-expansion-hero';

interface MediaAbout {
  overview: string;
  conclusion: string;
}

interface MediaContent {
  src: string;
  poster?: string;
  background: string;
  title: string;
  date: string;
  scrollToExpand: string;
  about: MediaAbout;
}

interface MediaContentCollection {
  [key: string]: MediaContent;
}

const sampleMediaContent: MediaContentCollection = {
  video: {
    src: '/assets/hero-video.mp4',
    poster: '/assets/hero-bg.png',
    background: '/assets/hero-bg.png',
    title: 'مُنجز خدماتك',
    date: 'دقة التنفيذ',
    scrollToExpand: 'مرّر للتوسيع',
    about: {
      overview:
        'منصة مُنجز تجمع خدمات الصيانة المنزلية والخدمات الرقمية في مكان واحد. اطلب خدمتك، حدّد سعرك، واستقبل عروضاً لحظية من مقدمي خدمات موثوقين مع دفع آمن بالضمان.',
      conclusion:
        'من السباكة والكهرباء إلى البرمجة والتصميم — تجربة سريعة، آمنة، واحترافية في الإمارات.',
    },
  },
  image: {
    src: '/assets/hero-bg.png',
    background:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1920&auto=format&fit=crop',
    title: 'فريق مُنجز',
    date: 'احترافية الأداء',
    scrollToExpand: 'مرّر للتوسيع',
    about: {
      overview:
        'فنيون محترفون في الصيانة والتشطيبات، ومبدعون في الخدمات الرقمية — كلهم في تطبيق واحد بنموذج المزايدة اللحظية.',
      conclusion:
        'حمّل التطبيق وابدأ طلبك بضغطة واحدة — جودة مضمونة وأسعار تناسب ميزانيتك.',
    },
  },
};

const MediaContent = ({ mediaType }: { mediaType: 'video' | 'image' }) => {
  const currentMedia = sampleMediaContent[mediaType];

  return (
    <div className='max-w-4xl mx-auto text-right' dir='rtl'>
      <div className='flex items-center gap-3 mb-8'>
        <Image
          src='/assets/logo.png'
          alt='مُنجز'
          width={120}
          height={48}
          className='h-12 w-auto rounded-lg'
          style={{ width: 'auto', height: '3rem' }}
        />
      </div>

      <h2 className='text-3xl font-bold mb-6 text-black dark:text-white'>
        عن منصة مُنجز
      </h2>
      <p className='text-lg mb-6 text-black/80 dark:text-white/80 leading-relaxed'>
        {currentMedia.about.overview}
      </p>
      <p className='text-lg mb-10 text-black/80 dark:text-white/80 leading-relaxed'>
        {currentMedia.about.conclusion}
      </p>

      <div className='grid gap-4 sm:grid-cols-3 mb-10'>
        <div className='rounded-2xl border border-black/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5'>
          <ShieldCheck className='mb-3 h-6 w-6 text-[#DC143C]' />
          <h3 className='font-bold mb-1'>دفع بالضمان</h3>
          <p className='text-sm text-black/60 dark:text-white/60'>
            أموالك محمية حتى تأكيد إتمام العمل
          </p>
        </div>
        <div className='rounded-2xl border border-black/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5'>
          <Zap className='mb-3 h-6 w-6 text-[#DC143C]' />
          <h3 className='font-bold mb-1'>مزايدة لحظية</h3>
          <p className='text-sm text-black/60 dark:text-white/60'>
            عروض فورية من أفضل المقدمين
          </p>
        </div>
        <div className='rounded-2xl border border-black/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5'>
          <MapPin className='mb-3 h-6 w-6 text-[#DC143C]' />
          <h3 className='font-bold mb-1'>ربط جغرافي</h3>
          <p className='text-sm text-black/60 dark:text-white/60'>
            أقرب الفنيين المؤهلين في منطقتك
          </p>
        </div>
      </div>

      <a
        href='#download'
        className='inline-flex items-center gap-2 rounded-xl bg-[#DC143C] px-6 py-3 font-bold text-white shadow-lg shadow-red-500/25 transition hover:bg-[#B22222]'
      >
        <Download className='h-5 w-5' />
        حمّل التطبيق الآن
      </a>
    </div>
  );
};

export const VideoExpansionTextBlend = () => {
  const mediaType = 'video';
  const currentMedia = sampleMediaContent[mediaType];

  useEffect(() => {
    window.scrollTo(0, 0);
    window.dispatchEvent(new Event('resetSection'));
  }, []);

  return (
    <div className='min-h-screen'>
      <ScrollExpandMedia
        mediaType={mediaType}
        mediaSrc={currentMedia.src}
        posterSrc={currentMedia.poster}
        bgImageSrc={currentMedia.background}
        title={currentMedia.title}
        date={currentMedia.date}
        scrollToExpand={currentMedia.scrollToExpand}
        textBlend
      >
        <MediaContent mediaType={mediaType} />
      </ScrollExpandMedia>
    </div>
  );
};

export const ImageExpansionTextBlend = () => {
  const mediaType = 'image';
  const currentMedia = sampleMediaContent[mediaType];

  useEffect(() => {
    window.scrollTo(0, 0);
    window.dispatchEvent(new Event('resetSection'));
  }, []);

  return (
    <div className='min-h-screen'>
      <ScrollExpandMedia
        mediaType={mediaType}
        mediaSrc={currentMedia.src}
        bgImageSrc={currentMedia.background}
        title={currentMedia.title}
        date={currentMedia.date}
        scrollToExpand={currentMedia.scrollToExpand}
        textBlend
      >
        <MediaContent mediaType={mediaType} />
      </ScrollExpandMedia>
    </div>
  );
};

export const VideoExpansion = () => {
  const mediaType = 'video';
  const currentMedia = sampleMediaContent[mediaType];

  useEffect(() => {
    window.scrollTo(0, 0);
    window.dispatchEvent(new Event('resetSection'));
  }, []);

  return (
    <div className='min-h-screen'>
      <ScrollExpandMedia
        mediaType={mediaType}
        mediaSrc={currentMedia.src}
        posterSrc={currentMedia.poster}
        bgImageSrc={currentMedia.background}
        title={currentMedia.title}
        date={currentMedia.date}
        scrollToExpand={currentMedia.scrollToExpand}
      >
        <MediaContent mediaType={mediaType} />
      </ScrollExpandMedia>
    </div>
  );
};

export const ImageExpansion = () => {
  const mediaType = 'image';
  const currentMedia = sampleMediaContent[mediaType];

  useEffect(() => {
    window.scrollTo(0, 0);
    window.dispatchEvent(new Event('resetSection'));
  }, []);

  return (
    <div className='min-h-screen'>
      <ScrollExpandMedia
        mediaType={mediaType}
        mediaSrc={currentMedia.src}
        bgImageSrc={currentMedia.background}
        title={currentMedia.title}
        date={currentMedia.date}
        scrollToExpand={currentMedia.scrollToExpand}
      >
        <MediaContent mediaType={mediaType} />
      </ScrollExpandMedia>
    </div>
  );
};

const Demo = () => {
  const [mediaType, setMediaType] = useState<'video' | 'image'>('video');
  const currentMedia = sampleMediaContent[mediaType];

  useEffect(() => {
    window.scrollTo(0, 0);
    window.dispatchEvent(new Event('resetSection'));
  }, [mediaType]);

  return (
    <div className='min-h-screen'>
      <div className='fixed top-4 left-4 z-50 flex gap-2'>
        <button
          type='button'
          onClick={() => setMediaType('video')}
          className={`px-4 py-2 rounded-lg text-sm font-bold ${
            mediaType === 'video'
              ? 'bg-white text-black'
              : 'bg-black/50 text-white border border-white/30'
          }`}
        >
          فيديو
        </button>
        <button
          type='button'
          onClick={() => setMediaType('image')}
          className={`px-4 py-2 rounded-lg text-sm font-bold ${
            mediaType === 'image'
              ? 'bg-white text-black'
              : 'bg-black/50 text-white border border-white/30'
          }`}
        >
          صورة
        </button>
      </div>

      <ScrollExpandMedia
        mediaType={mediaType}
        mediaSrc={currentMedia.src}
        posterSrc={mediaType === 'video' ? currentMedia.poster : undefined}
        bgImageSrc={currentMedia.background}
        title={currentMedia.title}
        date={currentMedia.date}
        scrollToExpand={currentMedia.scrollToExpand}
      >
        <MediaContent mediaType={mediaType} />
      </ScrollExpandMedia>
    </div>
  );
};

export default Demo;
