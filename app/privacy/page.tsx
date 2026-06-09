import styles from './page.module.css';

export default function Privacy() {
  return (
    <div className={styles.privacy}>
      <div className={styles.container}>
        <h1 className={styles.title}>Privacy Policy</h1>
        <div className={styles.content}>
          <p className={styles.text}>
            This privacy policy will be updated with your specific privacy practices.
          </p>
        </div>
      </div>
    </div>
  );
}
