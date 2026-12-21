import { useEffect, useState } from 'react';
import Button from '@/components/Button';
import Icon from '@/components/Icon';
import useTranslation from '@/hooks/useTranslation';
import categories, { getSubcategory } from '@/data/categories';
import { offices, whatsappLink } from '@/data/site';
import s from '@/styles/Form.module.css';

const emptyForm = {
  name: '',
  company: '',
  phone: '',
  customerType: '',
  category: '',
  office: offices[0].id,
  message: '',
};

const validate = (values) => {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'name';
  if (values.phone.replace(/[^\d]/g, '').length < 7) errors.phone = 'phone';
  if (values.message.trim().length < 5) errors.message = 'message';
  return errors;
};

// No backend: a valid inquiry is formatted and opened in WhatsApp for the chosen office.
export default function InquiryForm({ defaultCategory = '', defaultMessage = '' }) {
  const { t, pick } = useTranslation();
  const [values, setValues] = useState({ ...emptyForm, category: defaultCategory, message: defaultMessage });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState(false);

  // Prefill when arriving from a product "Send Inquiry" button
  useEffect(() => {
    setValues((v) => ({
      ...v,
      category: defaultCategory || v.category,
      message: defaultMessage || v.message,
    }));
  }, [defaultCategory, defaultMessage]);

  const errors = validate(values);
  const showError = (field) => (touched[field] || submitted) && errors[field];
  const fields = t('contact.fields');

  const update = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  const blur = (e) => setTouched((v) => ({ ...v, [e.target.name]: true }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length) return;

    const office = offices.find((o) => o.id === values.office) || offices[0];
    const sub = getSubcategory(values.category);
    const lines = [
      t('contact.waGreeting'),
      '',
      `${fields.name}: ${values.name.trim()}`,
      values.company.trim() && `${fields.company.replace(/\s*\(.*\)/, '')}: ${values.company.trim()}`,
      `${fields.phone}: ${values.phone.trim()}`,
      values.customerType && `${fields.customerType}: ${values.customerType}`,
      sub && `${fields.category}: ${pick(sub.category.name)} › ${pick(sub.name)}`,
      '',
      values.message.trim(),
    ].filter((line) => line !== false && line !== undefined && line !== null);

    window.open(whatsappLink(office.whatsapp, lines.join('\n')), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const reset = () => {
    setValues(emptyForm);
    setTouched({});
    setSubmitted(false);
    setSent(false);
  };

  if (sent) {
    return (
      <div className={s.success} role="status">
        <span className={s.successIcon}>
          <Icon name="check" size={32} strokeWidth={2} />
        </span>
        <h3>{t('contact.successTitle')}</h3>
        <p>{t('contact.successText')}</p>
        <Button variant="outline" onClick={reset}>
          {t('contact.sendAnother')}
        </Button>
      </div>
    );
  }

  return (
    <form className={s.form} onSubmit={handleSubmit} noValidate>
      <div className={s.row}>
        <label className={s.field}>
          <span className={s.label}>{fields.name} *</span>
          <input
            name="name"
            value={values.name}
            onChange={update}
            onBlur={blur}
            autoComplete="name"
            className={`${s.input} ${showError('name') ? s.invalid : ''}`}
            aria-invalid={Boolean(showError('name'))}
          />
          {showError('name') && <span className={s.error}>{t('contact.errors.name')}</span>}
        </label>
        <label className={s.field}>
          <span className={s.label}>{fields.company}</span>
          <input
            name="company"
            value={values.company}
            onChange={update}
            autoComplete="organization"
            className={s.input}
          />
        </label>
      </div>

      <div className={s.row}>
        <label className={s.field}>
          <span className={s.label}>{fields.phone} *</span>
          <input
            name="phone"
            type="tel"
            value={values.phone}
            onChange={update}
            onBlur={blur}
            autoComplete="tel"
            placeholder="+251 ..."
            className={`${s.input} ${showError('phone') ? s.invalid : ''}`}
            aria-invalid={Boolean(showError('phone'))}
          />
          {showError('phone') && <span className={s.error}>{t('contact.errors.phone')}</span>}
        </label>
        <label className={s.field}>
          <span className={s.label}>{fields.customerType}</span>
          <select name="customerType" value={values.customerType} onChange={update} className={s.input}>
            <option value="">{t('contact.select')}</option>
            {t('contact.customerTypes').map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className={s.field}>
        <span className={s.label}>{fields.category}</span>
        <select name="category" value={values.category} onChange={update} className={s.input}>
          <option value="">{t('contact.select')}</option>
          {categories.map((cat) => (
            <optgroup key={cat.slug} label={pick(cat.name)}>
              {cat.subs.map((sub) => (
                <option key={sub.id} value={sub.id}>
                  {pick(sub.name)}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>

      <fieldset className={s.field}>
        <legend className={s.label}>{fields.office}</legend>
        <div className={s.officeChoice}>
          {offices.map((office) => (
            <label key={office.id} className={`${s.officeOption} ${values.office === office.id ? s.officeActive : ''}`}>
              <input type="radio" name="office" value={office.id} checked={values.office === office.id} onChange={update} />
              <span className={s.radio} />
              <span>
                <strong>{t(`common.${office.id}`)}</strong>
                <small>{office.phone}</small>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className={s.field}>
        <span className={s.label}>{fields.message} *</span>
        <textarea
          name="message"
          rows={5}
          value={values.message}
          onChange={update}
          onBlur={blur}
          placeholder={fields.messagePlaceholder}
          className={`${s.input} ${s.textarea} ${showError('message') ? s.invalid : ''}`}
          aria-invalid={Boolean(showError('message'))}
        />
        {showError('message') && <span className={s.error}>{t('contact.errors.message')}</span>}
      </label>

      <Button type="submit" variant="whatsapp" full>
        {t('contact.submit')}
      </Button>
      <p className={s.note}>{t('contact.formNote')}</p>
    </form>
  );
}
