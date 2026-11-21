import Link from 'next/link';
import Icon from '@/components/Icon';
import s from '@/styles/Button.module.css';

// variant: primary | dark | outline | light | whatsapp
export default function Button({
  href,
  variant = 'primary',
  size,
  full,
  icon,
  external,
  className = '',
  children,
  ...rest
}) {
  const classes = [s.button, s[variant], size === 'small' && s.small, full && s.full, className]
    .filter(Boolean)
    .join(' ');
  const content = (
    <>
      {variant === 'whatsapp' && <Icon name="whatsapp" />}
      <span>{children}</span>
      {icon && <Icon name={icon} />}
    </>
  );

  if (href && external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...rest}>
        {content}
      </a>
    );
  }

  if (href) {
    return (
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} {...rest}>
      {content}
    </button>
  );
}
