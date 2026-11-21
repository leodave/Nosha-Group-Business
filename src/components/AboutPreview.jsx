import SplitSection from '@/components/SplitSection';
import Button from '@/components/Button';
import Icon from '@/components/Icon';
import useTranslation from '@/hooks/useTranslation';
import section from '@/styles/Section.module.css';
import s from '@/styles/Split.module.css';

export default function AboutPreview() {
  const { t } = useTranslation();
  const years = new Date().getFullYear() - 2010;

  return (
    <SplitSection
      image="aboutShipping"
      alt="Container ship at port"
      badge={{ value: `${years}+`, label: t('aboutPreview.badge') }}
      tone="beige"
    >
      <span className={section.eyebrow}>{t('aboutPreview.eyebrow')}</span>
      <h2 className={section.title}>{t('aboutPreview.title')}</h2>
      <p className={s.paragraph}>{t('aboutPreview.p1')}</p>
      <p className={s.paragraph}>{t('aboutPreview.p2')}</p>
      <ul className={s.points}>
        {t('aboutPreview.points').map((point) => (
          <li key={point}>
            <span className={s.check}>
              <Icon name="check" size={16} strokeWidth={2} />
            </span>
            {point}
          </li>
        ))}
      </ul>
      <Button href="/about" variant="dark" icon="arrowRight">
        {t('common.learnMore')}
      </Button>
    </SplitSection>
  );
}
