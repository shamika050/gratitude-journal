import styles from './QuoteDisplay.module.css';
import { getRandomQuoteForToday } from '../data/quotes';

export default function QuoteDisplay() {
  const quote = getRandomQuoteForToday();

  return (
    <div className={styles.quoteContainer}>
      <p className={styles.quote}>"{quote}"</p>
    </div>
  );
}