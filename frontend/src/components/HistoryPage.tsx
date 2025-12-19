import { useState, useEffect } from 'react';
import styles from './HistoryPage.module.css';
import { apiService } from '../services/apiService';
import { GratitudeEntry } from '../types';

interface HistoryPageProps {
  accessToken: string;
  sheetId: string;
  onBack: () => void;
}

export default function HistoryPage({ accessToken, sheetId, onBack }: HistoryPageProps) {
  const [entries, setEntries] = useState<GratitudeEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalEntries, setTotalEntries] = useState(0);
  const [searchDate, setSearchDate] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const pageSize = 10;
  const totalPages = Math.ceil(totalEntries / pageSize);

  useEffect(() => {
    fetchHistory(1);
  }, []);

  const fetchHistory = async (page: number) => {
    setLoading(true);
    setError(null);
    setIsSearching(false);

    try {
      const response = await apiService.getHistory(accessToken, sheetId, page, pageSize);
      setEntries(response.entries);
      setTotalEntries(response.total);
      setCurrentPage(page);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchDate) {
      fetchHistory(1);
      return;
    }

    setLoading(true);
    setError(null);
    setIsSearching(true);

    try {
      const response = await apiService.searchByDate(accessToken, sheetId, searchDate);
      if (response.found) {
        setEntries(response.entries);
        setTotalEntries(response.entries.length);
      } else {
        setEntries([]);
        setTotalEntries(0);
      }
      setCurrentPage(1);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleClearSearch = () => {
    setSearchDate('');
    fetchHistory(1);
  };

  return (
    <div className={styles.container}>
      <button className={styles.backButton} onClick={onBack}>
        ← Back to Home
      </button>

      <div className={styles.searchContainer}>
        <input
          type="date"
          className={styles.searchInput}
          value={searchDate}
          onChange={(e) => setSearchDate(e.target.value)}
          placeholder="Search by date"
        />
        <button className={styles.searchBtn} onClick={handleSearch} disabled={loading}>
          Search
        </button>
        {isSearching && (
          <button className={styles.searchBtn} onClick={handleClearSearch} disabled={loading}>
            Clear
          </button>
        )}
      </div>

      {error && <div className={styles.error}>{error}</div>}

      {loading ? (
        <div className={styles.loading}>Loading...</div>
      ) : entries.length === 0 ? (
        <div className={styles.empty}>No gratitude entries found</div>
      ) : (
        <>
          <div className={styles.entriesList}>
            {entries.map((entry, index) => (
              <div key={index} className={styles.entryCard}>
                <div className={styles.entryDate}>{entry.date}</div>
                <div className={styles.gratitudeItem}>
                  <div className={styles.gratitudeLabel}>Gratitude 1</div>
                  <div className={styles.gratitudeText}>{entry.gratitude_1}</div>
                </div>
                <div className={styles.gratitudeItem}>
                  <div className={styles.gratitudeLabel}>Gratitude 2</div>
                  <div className={styles.gratitudeText}>{entry.gratitude_2}</div>
                </div>
                <div className={styles.gratitudeItem}>
                  <div className={styles.gratitudeLabel}>Gratitude 3</div>
                  <div className={styles.gratitudeText}>{entry.gratitude_3}</div>
                </div>
              </div>
            ))}
          </div>

          {!isSearching && totalPages > 1 && (
            <div className={styles.pagination}>
              <button
                className={styles.paginationBtn}
                onClick={() => fetchHistory(currentPage - 1)}
                disabled={currentPage === 1 || loading}
              >
                ← Previous
              </button>
              <div className={styles.pageInfo}>
                Page {currentPage} of {totalPages}
              </div>
              <button
                className={styles.paginationBtn}
                onClick={() => fetchHistory(currentPage + 1)}
                disabled={currentPage === totalPages || loading}
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}