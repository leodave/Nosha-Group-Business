import Image from 'next/image';
import Button from '@/components/Button';
import useTranslation from '@/hooks/useTranslation';
import images from '@/data/images';
import s from '@/styles/Hero.module.css';

export default function Hero() {
  const { t } = useTranslation();
  const stats = t('hero.stats');

  return (
    <section className={s.hero}>
      <Image
        src={images.heroIndustrial}
        alt="Container port with cargo cranes"
        fill
        priority
        placeholder="blur"
        sizes="100vw"
        className={s.bg}
      />
      <div className={s.overlay} />

      <div className={s.content}>
        <span className={`${s.eyebrow} ${s.fade}`}>{t('hero.eyebrow')}</span>
        <h1 className={`${s.title} ${s.fade}`} style={{ animationDelay: '120ms' }}>
          {t('hero.title1')}
          <span className={s.accent}>{t('hero.title2')}</span>
        </h1>
        <p className={`${s.text} ${s.fade}`} style={{ animationDelay: '240ms' }}>
          {t('hero.text')}
        </p>
        <div className={`${s.actions} ${s.fade}`} style={{ animationDelay: '360ms' }}>
          <Button href="/products" icon="arrowRight">
            {t('common.exploreProducts')}
          </Button>
          <Button href="/contact" variant="light">
            {t('common.contactUs')}
          </Button>
        </div>
      </div>

      <div className={`${s.stats} ${s.fade}`} style={{ animationDelay: '520ms' }}>
        {stats.map((stat) => (
          <div key={stat.value + stat.label} className={s.stat}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
