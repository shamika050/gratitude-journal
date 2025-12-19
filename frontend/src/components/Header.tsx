import styles from './Header.module.css';

interface HeaderProps {
  onLogout?: () => void;
  showLogout?: boolean;
}

export default function Header({ onLogout, showLogout = false }: HeaderProps) {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Gratitude Journal</h1>
      <p className={styles.date}>{today}</p>
      {showLogout && onLogout && (
        <button className={styles.logoutBtn} onClick={onLogout}>
          Logout
        </button>
      )}
    </header>
  );
}