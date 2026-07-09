'use client';

import Image from 'next/image';
import {
  Wrench,
  Monitor,
  ShieldCheck,
  Zap,
  MapPin,
  Star,
  Bell,
  Check,
  Download,
} from 'lucide-react';

const maintenanceCats = [
  'سباكة',
  'كهرباء',
  'تكييف وتبريد',
  'نجارة',
  'دهانات وديكور',
  'تنظيف منازل',
  'صيانة أجهزة',
  'مكافحة حشرات',
];

const digitalCats = [
  'برمجة وتطوير',
  'تصميم جرافيك',
  'تصميم UI/UX',
  'مونتاج فيديو',
  'كتابة محتوى',
  'تعليق صوتي',
  'تسويق رقمي',
  'ترجمة',
];

const steps = [
  {
    n: '1',
    title: 'انشر طلبك',
    desc: 'اختر الخدمة، حدّد الميزانية، وأضف التفاصيل — صيانة بموقعك أو خدمة رقمية.',
  },
  {
    n: '2',
    title: 'استقبل العروض لحظياً',
    desc: 'المؤهلون يزايدون فوراً — قارن الأسعار والتقييمات واختر الأفضل.',
  },
  {
    n: '3',
    title: 'ادفع بأمان',
    desc: 'يُحجز المبلغ في نظام الضمان — أموالك محمية حتى تأكيد إتمام العمل.',
  },
  {
    n: '4',
    title: 'تسليم وإتمام',
    desc: 'المقدم ينفّذ ويسلّم، وأنت تؤكد — يُحرّر المبلغ بعد خصم عمولة المنصة.',
  },
  {
    n: '5',
    title: 'قيّم تجربتك',
    desc: 'تقييمك يحدّث سمعة المقدم ويساعد الآخرين في الاختيار.',
  },
  {
    n: '6',
    title: 'حل النزاعات',
    desc: 'عند الخلاف، الإدارة تحسم — إعادة المبلغ أو تحريره للمقدم.',
  },
];

const features = [
  {
    icon: Star,
    title: 'حدّد سعرك',
    desc: 'قدّم ميزانيتك واستقبل عروضاً تنافسية — مرونة وأفضل صفقة.',
  },
  {
    icon: Zap,
    title: 'مزايدة لحظية',
    desc: 'عروض فورية عبر إشعارات — لا انتظار ولا مكالمات متكررة.',
  },
  {
    icon: ShieldCheck,
    title: 'دفع بالضمان',
    desc: 'أموالك محجوزة حتى تأكيد الإتمام — جودة يمكنك الاعتماد عليها.',
  },
  {
    icon: MapPin,
    title: 'ربط جغرافي ذكي',
    desc: 'نربطك بأقرب الفنيين المؤهلين — استجابة أسرع للطوارئ.',
  },
  {
    icon: Star,
    title: 'تقييمات ومعارض',
    desc: 'اطّلع على التقييمات ومعرض الأعمال قبل اختيار العرض.',
  },
  {
    icon: Bell,
    title: 'إشعارات فورية',
    desc: 'تابع العروض والقبول والتسليم والإتمام من جوالك.',
  },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className='mb-3 inline-flex items-center gap-2 text-[13px] font-bold text-[#DC143C]'>
      <span className='h-0.5 w-7 rounded bg-gradient-to-l from-[#DC143C] to-transparent' />
      {children}
    </span>
  );
}

export default function LandingSections() {
  return (
    <div className='w-full bg-[#fafbfc] text-[#1a1113]' dir='rtl'>
      {/* Stats */}
      <div className='relative z-10 mx-auto -mt-6 w-[min(100%-2rem,1180px)]'>
        <div className='grid grid-cols-2 gap-4 rounded-2xl border border-[#e8eaed] bg-white p-6 shadow-[0_20px_50px_rgba(15,15,15,.12)] md:grid-cols-4 md:gap-0 md:p-8'>
          {[
            ['16+', 'فئة خدمة'],
            ['لحظي', 'مزايدة وإشعارات'],
            ['100%', 'دفع آمن بالضمان'],
            ['24/7', 'طلبات الطوارئ'],
          ].map(([num, label], i) => (
            <div
              key={label}
              className={`px-3 text-center ${i < 3 ? 'md:border-l md:border-[#e8eaed]' : ''}`}
            >
              <div className='mb-1 text-2xl font-black text-[#B22222]'>{num}</div>
              <div className='text-[13px] font-bold text-[#64748b]'>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* About */}
      <section id='about' className='py-20'>
        <div className='mx-auto w-[min(100%-2rem,1180px)]'>
          <div className='mx-auto mb-12 max-w-2xl text-center'>
            <SectionLabel>من هو مُنجز؟</SectionLabel>
            <h2 className='mb-3 text-3xl font-black md:text-4xl'>وجهتك الموثوقة لكل احتياجاتك</h2>
            <p className='text-[#64748b] leading-relaxed'>
              منصة رقمية متكاملة للخدمات الشاملة: الخدمات الفنية والصيانة المنزلية،
              والخدمات الرقمية والإبداعية — بنموذج العرض والطلب والمزايدة اللحظية
              ونظام الدفع الآمن بالضمان.
            </p>
          </div>

          <div className='grid gap-6 md:grid-cols-2'>
            <article className='rounded-2xl border border-[#e8eaed] bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg'>
              <div className='mb-5 flex h-13 w-13 items-center justify-center rounded-2xl bg-[#DC143C]/10 text-[#B22222]'>
                <Wrench className='h-7 w-7' />
              </div>
              <h3 className='mb-2 text-xl font-black'>خدمات المنزل والصيانة</h3>
              <p className='mb-5 text-[15px] text-[#64748b]'>
                فنيون محترفون، جودة عالية، وإنجاز سريع لكل احتياجات منزلك أو مكان عملك.
              </p>
              <ul className='space-y-2'>
                {[
                  'سباكة وكهرباء ونجارة',
                  'دهانات وتكييف وتنظيف',
                  'صيانة أجهزة ومكافحة حشرات',
                  'خدمات طوارئ — تسريب، انسداد، أعطال',
                ].map((t) => (
                  <li key={t} className='flex items-center gap-2 text-sm font-bold'>
                    <Check className='h-4 w-4 shrink-0 text-emerald-600' />
                    {t}
                  </li>
                ))}
              </ul>
            </article>

            <article className='rounded-2xl border border-[#e8eaed] bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg'>
              <div className='mb-5 flex h-13 w-13 items-center justify-center rounded-2xl bg-black/8 text-black'>
                <Monitor className='h-7 w-7' />
              </div>
              <h3 className='mb-2 text-xl font-black'>الخدمات الرقمية والإبداعية</h3>
              <p className='mb-5 text-[15px] text-[#64748b]'>
                من تطوير التطبيقات والمواقع إلى التصميمات الإبداعية والتسويق الرقمي.
              </p>
              <ul className='space-y-2'>
                {[
                  'برمجة وتطوير تطبيقات ومواقع',
                  'تصميم جرافيك وUI/UX وهوية بصرية',
                  'مونتاج فيديو ومحتوى وتعليق صوتي',
                  'تسويق رقمي وإدارة سوشيال ميديا',
                ].map((t) => (
                  <li key={t} className='flex items-center gap-2 text-sm font-bold'>
                    <Check className='h-4 w-4 shrink-0 text-emerald-600' />
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id='services' className='bg-white/70 py-20'>
        <div className='mx-auto w-[min(100%-2rem,1180px)]'>
          <div className='mx-auto mb-12 max-w-2xl text-center'>
            <SectionLabel>فئات الخدمات</SectionLabel>
            <h2 className='mb-3 text-3xl font-black md:text-4xl'>ابحث عن الخدمة التي تناسبك</h2>
            <p className='text-[#64748b]'>صيانة منزلية ورقمية — كل ما تحتاجه في تطبيق واحد.</p>
          </div>

          <p className='mb-3 text-sm font-black text-[#64748b]'>خدمات الصيانة المنزلية</p>
          <div className='mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4'>
            {maintenanceCats.map((c) => (
              <div
                key={c}
                className='rounded-[10px] border border-[#e8eaed] bg-white px-4 py-4 text-center text-[13px] font-extrabold transition hover:border-[#DC143C]/40 hover:bg-[#fdeef1]'
              >
                {c}
              </div>
            ))}
          </div>

          <p className='mb-3 text-sm font-black text-[#64748b]'>الخدمات الرقمية والإبداعية</p>
          <div className='grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4'>
            {digitalCats.map((c) => (
              <div
                key={c}
                className='rounded-[10px] border border-[#e8eaed] bg-white px-4 py-4 text-center text-[13px] font-extrabold transition hover:border-[#DC143C]/40 hover:bg-[#fdeef1]'
              >
                {c}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How */}
      <section id='how' className='py-20'>
        <div className='mx-auto w-[min(100%-2rem,1180px)]'>
          <div className='mx-auto mb-12 max-w-2xl text-center'>
            <SectionLabel>كيف يعمل مُنجز؟</SectionLabel>
            <h2 className='mb-3 text-3xl font-black md:text-4xl'>اطلب الخدمة... واترك الباقي علينا</h2>
            <p className='text-[#64748b]'>من نشر الطلب إلى الإتمام — رحلة بسيطة وشفافة وآمنة.</p>
          </div>
          <div className='grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
            {steps.map((s) => (
              <article
                key={s.n}
                className='rounded-2xl border border-[#e8eaed] bg-white p-6 shadow-sm'
              >
                <div className='mb-4 flex h-9 w-9 items-center justify-center rounded-[10px] bg-gradient-to-br from-[#DC143C] to-[#B22222] text-sm font-black text-white'>
                  {s.n}
                </div>
                <h4 className='mb-2 font-black'>{s.title}</h4>
                <p className='text-sm leading-relaxed text-[#64748b]'>{s.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id='features' className='bg-white/70 py-20'>
        <div className='mx-auto w-[min(100%-2rem,1180px)]'>
          <div className='mx-auto mb-12 max-w-2xl text-center'>
            <SectionLabel>لماذا مُنجز؟</SectionLabel>
            <h2 className='mb-3 text-3xl font-black md:text-4xl'>حلول ذكية لراحة وأمان أكبر</h2>
            <p className='text-[#64748b]'>تقنيات تجعل تجربتك أسرع وأكثر مرونة.</p>
          </div>
          <div className='grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
            {features.map((f) => (
              <article
                key={f.title}
                className='rounded-2xl border border-[#e8eaed] bg-white p-6'
              >
                <f.icon className='mb-4 h-8 w-8 text-[#B22222]' />
                <h4 className='mb-2 font-black'>{f.title}</h4>
                <p className='text-sm leading-relaxed text-[#64748b]'>{f.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Audience */}
      <section id='providers' className='py-20'>
        <div className='mx-auto w-[min(100%-2rem,1180px)]'>
          <div className='mx-auto mb-12 max-w-2xl text-center'>
            <SectionLabel>لمن مُنجز؟</SectionLabel>
            <h2 className='text-3xl font-black md:text-4xl'>سواء كنت عميلاً أو مقدم خدمة</h2>
          </div>
          <div className='grid gap-6 md:grid-cols-2'>
            <article className='relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F0F0F] to-[#1A1A1A] p-9 text-white'>
              <h3 className='mb-3 text-2xl font-black'>للعملاء</h3>
              <p className='mb-5 max-w-md text-[15px] text-white/90'>
                سجّل، اختر الخدمة، وقدّم طلبك. أفضل المقدمين يصلون إليك بضغطة واحدة.
              </p>
              <ul className='mb-6 space-y-2.5'>
                {['اطلب من جوالك بكل سهولة', 'قارن العروض واختر الأنسب', 'ادفع بأمان حتى إتمام العمل'].map(
                  (t) => (
                    <li key={t} className='flex items-center gap-2 text-sm font-bold'>
                      <Check className='h-[18px] w-[18px] opacity-85' />
                      {t}
                    </li>
                  )
                )}
              </ul>
              <a
                href='#download'
                className='inline-flex rounded-[10px] bg-white px-6 py-3 text-sm font-bold text-black'
              >
                ابدأ الآن
              </a>
            </article>

            <article className='relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#DC143C] to-[#B22222] p-9 text-white'>
              <h3 className='mb-3 text-2xl font-black'>لمقدمي الخدمات</h3>
              <p className='mb-5 max-w-md text-[15px] text-white/90'>
                اعرض تخصصك ومعرض أعمالك، واستقبل طلبات مطابقة — وزِد دخلك.
              </p>
              <ul className='mb-6 space-y-2.5'>
                {[
                  'طلبات مطابقة لتخصصك وموقعك',
                  'قدّم عروضك وتنافس باحترافية',
                  'محفظة إلكترونية وسحب آمن',
                ].map((t) => (
                  <li key={t} className='flex items-center gap-2 text-sm font-bold'>
                    <Check className='h-[18px] w-[18px] opacity-85' />
                    {t}
                  </li>
                ))}
              </ul>
              <a
                href='#download'
                className='inline-flex rounded-[10px] border border-white/35 bg-white/15 px-6 py-3 text-sm font-bold text-white'
              >
                انضم كمقدم
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* Download */}
      <section id='download' className='pb-20'>
        <div className='mx-auto w-[min(100%-2rem,1180px)]'>
          <div className='grid items-center gap-8 rounded-[20px] bg-gradient-to-br from-[#0F0F0F] to-[#241a1c] px-8 py-12 text-white shadow-xl md:grid-cols-[1fr_auto] md:px-12'>
            <div>
              <h2 className='mb-2 text-2xl font-black md:text-3xl'>
                خدمتك القادمة على بُعد ضغطة واحدة
              </h2>
              <p className='max-w-xl text-[15px] text-white/70'>
                حمّل تطبيق مُنجز — صيانة منزلية، خدمات رقمية، وكل ما تحتاجه في مكان واحد.
              </p>
            </div>
            <div className='flex flex-col gap-3'>
              <a
                href='#'
                className='flex min-w-[200px] items-center gap-3 rounded-xl border border-white/18 bg-white/8 px-5 py-3 transition hover:bg-white/14'
              >
                <Download className='h-7 w-7' />
                <div className='text-start leading-tight'>
                  <small className='block text-[10px] font-semibold opacity-70'>حمّل من</small>
                  <strong className='text-[15px] font-extrabold'>App Store</strong>
                </div>
              </a>
              <a
                href='#'
                className='flex min-w-[200px] items-center gap-3 rounded-xl border border-white/18 bg-white/8 px-5 py-3 transition hover:bg-white/14'
              >
                <Download className='h-7 w-7' />
                <div className='text-start leading-tight'>
                  <small className='block text-[10px] font-semibold opacity-70'>حمّل من</small>
                  <strong className='text-[15px] font-extrabold'>Google Play</strong>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className='bg-[#0F0F0F] px-5 pb-7 pt-14 text-white/75'>
        <div className='mx-auto w-[min(100%,1180px)]'>
          <div className='mb-10 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]'>
            <div>
              <Image
                src='/assets/logo.png'
                alt='مُنجز'
                width={120}
                height={48}
                className='mb-3 rounded-xl'
                style={{ width: 'auto', height: '3.5rem' }}
              />
              <p className='mb-2 text-[13px] font-extrabold text-white'>
                محرم رضوان للبرمجيات ونظم المعلومات
              </p>
              <p className='max-w-sm text-sm leading-relaxed'>
                منصة رقمية متكاملة للخدمات الشاملة — صيانة منزلية وخدمات رقمية وإبداعية،
                بنموذج المزايدة اللحظية والدفع الآمن.
              </p>
            </div>
            <div>
              <h5 className='mb-4 text-sm font-black text-white'>روابط</h5>
              <ul className='space-y-2.5 text-sm'>
                <li>
                  <a href='#about' className='hover:text-white'>
                    عن المنصة
                  </a>
                </li>
                <li>
                  <a href='#services' className='hover:text-white'>
                    الخدمات
                  </a>
                </li>
                <li>
                  <a href='#how' className='hover:text-white'>
                    كيف يعمل
                  </a>
                </li>
                <li>
                  <a href='#features' className='hover:text-white'>
                    المميزات
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5 className='mb-4 text-sm font-black text-white'>الشركة</h5>
              <ul className='space-y-2.5 text-sm'>
                <li>
                  <a href='http://localhost:5088/api/about' className='hover:text-white'>
                    API — حول التطبيق
                  </a>
                </li>
                <li>
                  <a href='http://localhost:5088/swagger' className='hover:text-white'>
                    توثيق المطورين
                  </a>
                </li>
                <li>
                  <a href='http://localhost:5088/admin/' className='hover:text-white'>
                    لوحة الإدارة
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className='flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-[13px]'>
            <span>© 2026 جميع الحقوق محفوظة لشركة محرم رضوان للبرمجيات ونظم المعلومات</span>
            <span>
              برعاية{' '}
              <a href='#' className='font-bold text-white/90'>
                محرم رضوان للبرمجيات ونظم المعلومات
              </a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
