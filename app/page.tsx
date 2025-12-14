'use client';

import { useEffect, useState } from 'react';
import ContentSection from '@/components/ContentSection';
import LoadingSpinner from '@/components/LoadingSpinner';

interface FilteredContent {
  evaluationFees: string[];
  medications: string[];
  locations: string[];
  treatmentApproach: string[];
}

export default function Home() {
  const [content, setContent] = useState<FilteredContent>({
    evaluationFees: [],
    medications: [],
    locations: [],
    treatmentApproach: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchContent = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('/api/fetch-doc');
      if (!response.ok) {
        throw new Error('Failed to fetch document content');
      }
      const data = await response.json();
      setContent(data);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Error fetching content:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContent();
    // Auto-refresh every 5 minutes
    const interval = setInterval(fetchContent, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Fountain Social Media Content
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Key information curated for the social media team
          </p>
          {lastUpdated && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              Last updated: {lastUpdated.toLocaleString()}
            </p>
          )}
          <button
            onClick={fetchContent}
            disabled={loading}
            className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Refreshing...' : 'Refresh Now'}
          </button>
        </div>

        {loading && <LoadingSpinner />}

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            <p className="font-bold">Error:</p>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <div className="grid gap-6 md:grid-cols-2">
            <ContentSection
              title="Evaluation Fees & Offers"
              icon="💰"
              content={content.evaluationFees}
            />
            <ContentSection
              title="Medications We Prescribe"
              icon="💊"
              content={content.medications}
            />
            <ContentSection
              title="Where We Operate"
              icon="📍"
              content={content.locations}
            />
            <ContentSection
              title="Treatment Approach"
              icon="🎯"
              content={content.treatmentApproach}
            />
          </div>
        )}
      </div>
    </main>
  );
}

