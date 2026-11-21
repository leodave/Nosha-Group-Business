import Image from 'next/image';
import Reveal from '@/components/Reveal';
import images from '@/data/images';
import section from '@/styles/Section.module.css';
import s from '@/styles/Split.module.css';

// Reusable image + content layout. `badge` shows a gold stat card over the image.
export default function SplitSection({
  image,
  secondaryImage,
  alt = '',
  badge,
  reverse = false,
  tone,
  children,
}) {
  return (
    <section className={`${section.section} ${tone ? section[tone] : ''}`}>
      <div className={`${section.container} ${s.split} ${reverse ? s.reverse : ''}`}>
        <Reveal className={s.media}>
          <div className={s.frame}>
            <Image src={images[image]} alt={alt} fill placeholder="blur" sizes="(max-width: 960px) 100vw, 50vw" className={s.image} />
          </div>
          {secondaryImage && (
            <div className={s.secondary}>
              <Image src={images[secondaryImage]} alt="" fill placeholder="blur" sizes="240px" className={s.image} />
            </div>
          )}
          {badge && (
            <div className={s.badge}>
              <strong>{badge.value}</strong>
              <span>{badge.label}</span>
            </div>
          )}
        </Reveal>
        <Reveal className={s.content} delay={120}>
          {children}
        </Reveal>
      </div>
    </section>
  );
}
