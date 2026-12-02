'use client';

import ContactForm from '@/components/ContactForm';
import { ContactFormData } from '@/types/project';
import styles from './page.module.css';

export default function ContactPage() {
  const handleSubmit = async (data: ContactFormData) => {
    // In a real application, this would send to an API endpoint
    // For now, we'll simulate an API call
    console.log('Form submitted:', data);
    
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    // In production, you would send to:
    // - Formspree
    // - Netlify Forms
    // - Your own API endpoint
    // - Email service like SendGrid
    
    // Example with fetch:
    // const response = await fetch('/api/contact', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(data),
    // });
    // if (!response.ok) throw new Error('Failed to send message');
  };

  return (
    <div className={styles.contactPage}>
      <div className="container">
        <header className={styles.pageHeader}>
          <h1>Get in Touch</h1>
          <p className={styles.pageDescription}>
            I&apos;m always open to discussing new projects, collaboration opportunities, 
            or just having a chat about machine learning and AI.
          </p>
        </header>

        <div className={styles.contactContent}>
          <div className={styles.formContainer}>
            <ContactForm onSubmit={handleSubmit} />
          </div>

          <div className={styles.contactInfo}>
            <h2>Contact Information</h2>
            
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3>Email</h3>
                <a href="mailto:vincent.atmadjaya@binus.ac.id">vincent.atmadjaya@binus.ac.id</a>
              </div>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <h3>Phone</h3>
                <a href="tel:+6281317279769">+62 813 1727 9769</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
