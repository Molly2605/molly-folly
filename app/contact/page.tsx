'use client';

import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import styles from './page.module.css';
import { useLanguage } from '@/components/LanguageProvider';

export default function Contact() {
  const { locale } = useLanguage();
  const isEnglish = locale === 'en';
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'success' | 'error'
  >('idle');

  useEffect(() => {
    if (submitStatus !== 'success') return;
    const timeout = window.setTimeout(() => setSubmitStatus('idle'), 5000);
    return () => window.clearTimeout(timeout);
  }, [submitStatus]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(isEnglish ? 'Error sending the form' : 'Error al enviar el formulario');
      }

      setSubmitStatus('success');

      setFormData({
        name: '',
        email: '',
        company: '',
        message: '',
      });

    } catch (error) {
      console.error(error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.contact}>
      <div className={styles.container}>
        {/* Header */}
        <section className={styles.header}>
          <p className={styles.eyebrow}>{isEnglish ? "Let's work together" : 'Trabajemos juntas/os'}</p>
          <h1 className={styles.title}>{isEnglish ? 'Contact' : 'Contacto'}</h1>

          <p className={styles.subtitle}>
            {isEnglish ? 'Have a project in mind?' : '¿Tenés un proyecto en mente?'}
          </p>

          <p className={styles.subtitle}>
            {isEnglish ? 'Tell me your idea and let’s create something that makes your brand stand out.' : 'Contame tu idea y creemos algo que haga destacar a tu marca.'}
          </p>
        </section>

        {/* Contact Content */}
        <section className={styles.content}>
          <div className={styles.info}>
            <div className={styles.infoBlock}>
              <h2 className={styles.infoTitle}>{isEnglish ? "Let's talk" : 'Hablemos'}</h2>

              <p className={styles.infoText}>
                {isEnglish ? 'Whether you are starting a project from scratch, refreshing your brand identity, or improving a digital product experience, I would love to hear your idea and help turn it into something memorable.' : 'Ya sea que estés empezando un proyecto desde cero, quieras renovar la identidad de tu marca o mejorar la experiencia de un producto digital, me encantaría conocer tu idea y ayudarte a convertirla en algo memorable.'}
              </p>
            </div>

            <div className={styles.infoBlock}>
              <h3 className={styles.infoSubtitle}>Email</h3>

              <a
                href="mailto:mililasschar@gmail.com"
                className={styles.infoLink}
              >
                mililasschar@gmail.com
              </a>
            </div>

            <div className={styles.infoBlock}>
              <h3 className={styles.infoSubtitle}>{isEnglish ? 'Response time' : 'Tiempo de respuesta'}</h3>

              <p className={styles.infoText}>
                {isEnglish ? 'I usually reply within 24 to 48 business hours.' : 'Suelo responder dentro de las 24 a 48 horas hábiles.'}
              </p>
            </div>
          </div>

          <div className={styles.formContainer}>
            <form className={styles.form} onSubmit={handleSubmit} aria-describedby="form-status">
              <div className={styles.formGroup}>
                <label htmlFor="name" className={styles.label}>
                  {isEnglish ? 'Name' : 'Nombre'}
                </label>

                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={styles.input}
                  required
                  autoComplete="name"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email" className={styles.label}>
                  Email
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={styles.input}
                  required
                  autoComplete="email"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="company" className={styles.label}>
                  {isEnglish ? 'Company (Optional)' : 'Empresa (Opcional)'}
                </label>

                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className={styles.input}
                  autoComplete="organization"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message" className={styles.label}>
                  {isEnglish ? 'Tell me about your project' : 'Contame sobre tu proyecto'}
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className={styles.textarea}
                  rows={6}
                  required
                  minLength={20}
                />
              </div>

              <button
                type="submit"
                className={styles.submitButton}
                disabled={isSubmitting}
              >
                {isSubmitting ? (isEnglish ? 'Sending...' : 'Enviando...') : (isEnglish ? 'Send message' : 'Enviar mensaje')}
              </button>

              {submitStatus === 'success' && (
                <div id="form-status" className={styles.successMessage} role="status">
                  {isEnglish ? 'Thank you! Your message was sent successfully. I will get back to you as soon as possible.' : '¡Gracias! Tu mensaje fue enviado correctamente. Me pondré en contacto con vos lo antes posible.'}
                </div>
              )}

              {submitStatus === 'error' && (
                <div id="form-status" className={styles.errorMessage} role="alert">
                  {isEnglish ? 'There was an error sending your message. Please try again or email me directly at ' : 'Ocurrió un error al enviar el mensaje. Intentá nuevamente o escribime directamente a '}
                  <strong>mililasschar@gmail.com</strong>.
                </div>
              )}
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
