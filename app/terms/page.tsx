import styles from './page.module.css';

export default function Terms() {
  return (
    <div className={styles.terms}>
      <div className={styles.container}>
        <h1 className={styles.title}>Terms of Service</h1>
        <div className={styles.content}>
          <p className={styles.text}>
            This terms of service page will be updated with your specific terms and conditions.
          </p>
        </div>
      </div>
    </div>
  );
}
