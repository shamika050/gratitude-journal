import { useState } from 'react';
import styles from './Home.module.css';
import Header from '../components/Header';
import QuoteDisplay from '../components/QuoteDisplay';
import GratitudeForm from '../components/GratitudeForm';
import HistoryPage from '../components/HistoryPage';

interface HomeProps {
  accessToken: string;
  sheetId: string;
  onLogout: () => void;
}

export default function Home({ accessToken, sheetId, onLogout }: HomeProps) {
  const [showHistory, setShowHistory] = useState(false);

  return (
    <div className={styles.container}>
      <Header onLogout={onLogout} showLogout={true} />
      <div className={styles.content}>
        {showHistory ? (
          <HistoryPage
            accessToken={accessToken}
            sheetId={sheetId}
            onBack={() => setShowHistory(false)}
          />
        ) : (
          <>
            <QuoteDisplay />
            <GratitudeForm
              accessToken={accessToken}
              sheetId={sheetId}
              onHistoryClick={() => setShowHistory(true)}
            />
          </>
        )}
      </div>
    </div>
  );
}