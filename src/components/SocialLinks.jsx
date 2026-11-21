import Icon from '@/components/Icon';
import { socialLinks } from '@/data/site';
import s from '@/styles/Social.module.css';

export default function SocialLinks({ dark = false }) {
  const links = socialLinks.filter((link) => link.url);
  if (!links.length) return null;

  return (
    <ul className={`${s.list} ${dark ? s.dark : ''}`}>
      {links.map((link) => (
        <li key={link.id}>
          <a href={link.url} target="_blank" rel="noopener noreferrer" aria-label={link.label} className={s.item}>
            <Icon name={link.id} size={18} />
          </a>
        </li>
      ))}
    </ul>
  );
}
