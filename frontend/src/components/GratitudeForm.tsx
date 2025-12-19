import { useState } from 'react';
import styles from './GratitudeForm.module.css';
import { apiService } from '../services/apiService';

interface GratitudeFormProps {
  accessToken: string;
  sheetId: string;
  onSuccess?: () => void;
  onHistoryClick?: () => void;
}

export default function GratitudeForm({
  accessToken,
  sheetId,
  onSuccess,
  onHistoryClick,
}: GratitudeFormProps) {
  const [gratitude1, setGratitude1] = useState('');
  const [gratitude2, setGratitude2] = useState('');
  const [gratitude3, setGratitude3] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const isValid = gratitude1.length >= 10 && gratitude2.length >= 10 && gratitude3.length >= 10;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isValid) {
      setMessage({ type: 'error', text: 'Each gratitude must be at least 10 characters' });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      await apiService.submitGratitude(
        gratitude1,
        gratitude2,
        gratitude3,
        accessToken,
        sheetId
      );

      setMessage({ type: 'success', text: '✓ Gratitude saved successfully!' });
      setGratitude1('');
      setGratitude2('');
      setGratitude3('');

      if (onSuccess) {
        onSuccess();
      }

      setTimeout(() => setMessage(null), 3000);
    } catch (error: any) {
      setMessage({ type: 'error', text: error.message || 'Failed to save gratitude' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label className={styles.label}>First Gratitude</label>
          <textarea
            className={styles.textarea}
            value={gratitude1}
            onChange={(e) => setGratitude1(e.target.value)}
            placeholder="What are you grateful for today?"
            disabled={loading}
          />
          <div className={`${styles.charCount} ${gratitude1.length < 10 && gratitude1.length > 0 ? styles.invalid : ''}`}>
            {gratitude1.length}/10 (minimum)
          </div>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Second Gratitude</label>
          <textarea
            className={styles.textarea}
            value={gratitude2}
            onChange={(e) => setGratitude2(e.target.value)}
            placeholder="What else are you grateful for?"
            disabled={loading}
          />
          <div className={`${styles.charCount} ${gratitude2.length < 10 && gratitude2.length > 0 ? styles.invalid : ''}`}>
            {gratitude2.length}/10 (minimum)
          </div>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Third Gratitude</label>
          <textarea
            className={styles.textarea}
            value={gratitude3}
            onChange={(e) => setGratitude3(e.target.value)}
            placeholder="One more thing you're grateful for?"
            disabled={loading}
          />
          <div className={`${styles.charCount} ${gratitude3.length < 10 && gratitude3.length > 0 ? styles.invalid : ''}`}>
            {gratitude3.length}/10 (minimum)
          </div>
        </div>

        {loading && <div className={styles.loading}>Saving...</div>}

        {message && (
          <div className={`${styles.message} ${styles[message.type]}`}>
            {message.text}
          </div>
        )}

        <div className={styles.buttonContainer}>
          <button
            type="submit"
            className={styles.submitBtn}
            disabled={!isValid || loading}
          >
            {loading ? 'Saving...' : 'Submit Gratitude'}
          </button>
          <button
            type="button"
            className={styles.historyBtn}
            onClick={onHistoryClick}
            disabled={loading}
          >
            View History
          </button>
        </div>
      </form>
    </div>
  );
}