'use client';

import { useState } from 'react';
import ReadingProgress from '@/components/ReadingProgress';

export default function Home() {
  const [formData, setFormData] = useState({
    mode: 'bookclub', // 'bookclub' or 'personal'
    bookTitle: '',
    author: '',
    discussionNotes: '',
    clubName: '',
    meetingDate: '',
    vibe: 'cozy',
    imageStyle: 'watercolor', // Image style option
    readingProgress: 0, // 0-100
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ url?: string; error?: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate recap');
      }

      setResult({ url: data.url });
    } catch (error) {
      setResult({ error: error instanceof Error ? error.message : 'Something went wrong' });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">
            📚 Book Review & Recap Generator
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Transform your {formData.mode === 'bookclub' ? 'book club discussion' : 'reading notes'} into a beautiful, shareable document
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 space-y-6">
          {/* Mode Toggle */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3">
              What are you creating?
            </label>
            <div className="flex gap-4">
              <label className="flex-1 cursor-pointer">
                <input
                  type="radio"
                  name="mode"
                  value="bookclub"
                  checked={formData.mode === 'bookclub'}
                  onChange={handleChange}
                  className="peer sr-only"
                />
                <div className="px-6 py-4 rounded-lg border-2 border-gray-300 dark:border-gray-600 peer-checked:border-amber-500 peer-checked:bg-amber-50 dark:peer-checked:bg-amber-900/20 transition-all text-center">
                  <div className="text-2xl mb-2">👥</div>
                  <div className="font-semibold text-gray-800 dark:text-gray-200">Book Club Recap</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Group discussion notes</div>
                </div>
              </label>
              <label className="flex-1 cursor-pointer">
                <input
                  type="radio"
                  name="mode"
                  value="personal"
                  checked={formData.mode === 'personal'}
                  onChange={handleChange}
                  className="peer sr-only"
                />
                <div className="px-6 py-4 rounded-lg border-2 border-gray-300 dark:border-gray-600 peer-checked:border-rose-500 peer-checked:bg-rose-50 dark:peer-checked:bg-rose-900/20 transition-all text-center">
                  <div className="text-2xl mb-2">📝</div>
                  <div className="font-semibold text-gray-800 dark:text-gray-200">Personal Review</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Your own thoughts</div>
                </div>
              </label>
            </div>
          </div>

          {/* Book Title */}
          <div>
            <label htmlFor="bookTitle" className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
              Book Title *
            </label>
            <input
              type="text"
              id="bookTitle"
              name="bookTitle"
              value={formData.bookTitle}
              onChange={handleChange}
              required
              placeholder="Pride and Prejudice"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
            />
          </div>

          {/* Author */}
          <div>
            <label htmlFor="author" className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
              Author
            </label>
            <input
              type="text"
              id="author"
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="Jane Austen"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
            />
          </div>

          {/* Discussion Notes */}
          <div>
            <label htmlFor="discussionNotes" className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
              {formData.mode === 'bookclub' ? 'Discussion Notes' : 'Your Thoughts & Notes'} *
            </label>
            <textarea
              id="discussionNotes"
              name="discussionNotes"
              value={formData.discussionNotes}
              onChange={handleChange}
              required
              rows={8}
              placeholder={formData.mode === 'bookclub'
                ? "Paste your raw discussion notes here... Themes, quotes, hot takes, and highlights!"
                : "Share your thoughts, favorite quotes, opinions, and what stood out to you..."}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent transition resize-y"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Include themes, favorite quotes, opinions, and {formData.mode === 'bookclub' ? 'discussion' : 'reading'} highlights
            </p>
          </div>

          {/* Optional Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Club Name (only for bookclub mode) */}
            {formData.mode === 'bookclub' && (
              <div>
                <label htmlFor="clubName" className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                  Club Name
                </label>
                <input
                  type="text"
                  id="clubName"
                  name="clubName"
                  value={formData.clubName}
                  onChange={handleChange}
                  placeholder="Book Club"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                />
              </div>
            )}

            {/* Meeting Date / Finished Reading Date */}
            <div className={formData.mode === 'bookclub' ? '' : 'md:col-span-2'}>
              <label htmlFor="meetingDate" className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                {formData.mode === 'bookclub' ? 'Meeting Date' : 'Finished Reading'}
              </label>
              <input
                type="date"
                id="meetingDate"
                name="meetingDate"
                value={formData.meetingDate}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
              />
            </div>
          </div>

          {/* Style Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Vibe */}
            <div>
              <label htmlFor="vibe" className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                Document Vibe
              </label>
              <select
                id="vibe"
                name="vibe"
                value={formData.vibe}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
              >
                <option value="cozy">Cozy & Bookish</option>
                <option value="academic">Academic</option>
                <option value="fun">Fun & Vibrant</option>
                <option value="thoughtful">Thoughtful & Elegant</option>
                <option value="modern">Modern</option>
                <option value="classic">Classic</option>
              </select>
            </div>

            {/* Image Style */}
            <div>
              <label htmlFor="imageStyle" className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                Image Style
              </label>
              <select
                id="imageStyle"
                name="imageStyle"
                value={formData.imageStyle}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
              >
                <option value="watercolor">🎨 Watercolor Illustrations</option>
                <option value="vintage">📚 Vintage Book Covers</option>
                <option value="minimalist">✨ Minimalist Line Art</option>
                <option value="photorealistic">📷 Photorealistic</option>
                <option value="bookshop">☕ Cozy Bookshop Aesthetic</option>
                <option value="abstract">🌈 Abstract & Artistic</option>
                <option value="ink">🖋️ Ink Illustrations</option>
                <option value="none">🚫 No Images</option>
              </select>
            </div>
          </div>

          {/* Reading Progress (Personal Mode Only) */}
          {formData.mode === 'personal' && (
            <ReadingProgress
              initialProgress={formData.readingProgress}
              onChange={(progress) => setFormData(prev => ({ ...prev, readingProgress: progress }))}
            />
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-white font-bold py-4 px-6 rounded-lg transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Creating Your Recap...
              </span>
            ) : (
              '✨ Generate Book Club Recap'
            )}
          </button>
        </form>

        {/* Result */}
        {result && (
          <div className="mt-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            {result.url ? (
              <div className="text-center space-y-4">
                <div className="text-6xl mb-4">🎉</div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Your Recap is Ready!</h2>
                <p className="text-gray-600 dark:text-gray-300">
                  Share it with your book club or save it for posterity
                </p>
                <a
                  href={result.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-[1.02] shadow-lg"
                >
                  View Your Recap →
                </a>
                <div className="pt-4">
                  <p className="text-sm text-gray-500 dark:text-gray-400 break-all">
                    {result.url}
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center space-y-4">
                <div className="text-6xl mb-4">❌</div>
                <h2 className="text-2xl font-bold text-red-600 dark:text-red-400">Something Went Wrong</h2>
                <p className="text-gray-600 dark:text-gray-300">{result.error}</p>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>Powered by Gamma&apos;s Generate API</p>
          <p className="mt-2">Perfect for sharing on Goodreads, X, or via email 📬</p>
        </div>
      </div>
    </div>
  );
}
