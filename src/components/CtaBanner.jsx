import Image from 'next/image';
import Button from '@/components/Button';
import Reveal from '@/components/Reveal';
import useTranslation from '@/hooks/useTranslation';
import images from '@/data/images';
import { offices, whatsappLink } from '@/data/site';
import section from '@/styles/Section.module.css';
import s from '@/styles/CtaBanner.module.css';

export default function CtaBanner({ title, text }) {
  const { t } = useTranslation();

  return (
    <section className={s.wrap}>
      <div className={section.container}>
        <Reveal className={s.banner}>
          <Image src={images.jConstruction} alt="" fill placeholder="blur" sizes="(max-width: 1280px) 100vw, 1240px" className={s.bg} />
          <div className={s.overlay} />
          <div className={s.content}>
            <h2 className={s.title}>{title || t('ctaBanner.title')}</h2>
            <p className={s.text}>{text || t('ctaBanner.text')}</p>
          </div>
          <div className={s.actions}>
            <Button href="/contact" icon="arrowRight">
              {t('common.inquire')}
            </Button>
            <Button href={whatsappLink(offices[0].whatsapp, t('contact.waGreeting'))} external variant="whatsapp">
              {t('common.whatsapp')}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
