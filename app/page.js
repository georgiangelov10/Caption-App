'use client';

import { useMemo, useState } from 'react';

const platforms = ['Instagram', 'TikTok', 'Facebook', 'LinkedIn'];
const tones = ['Premium', 'Friendly', 'Funny', 'Minimal', 'Elegant', 'Bold'];
const languages = ['English', 'Bulgarian'];

export default function Home() {
  const [topic, setTopic] = useState('');
  const [platform, setPlatform] = useState('Instagram');
  const [tone, setTone] = useState('Premium');
  const [language, setLanguage] = useState('English');
  const [includeHashtags, setIncludeHashtags] = useState(true);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const canGenerate = useMemo(() => topic.trim().length >= 5 && !isLoading, [topic, isLoading]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setResult('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, platform, tone, language, includeHashtags }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong.');
      }

      setResult(data.caption);
    } catch (err) {
      setError(err.message || 'Unable to generate caption.');
    } finally {
      setIsLoading(false);
    }
  }

  async function copyResult() {
    if (!result) return;
    await navigator.clipboard.writeText(result);
  }

  return (
    <main className="page-shell">
      <section className="hero-card">
        <div className="eyebrow">OpenAI powered content tool</div>
        <h1>AI Caption Studio</h1>
        <p className="subtitle">
          Generate polished captions for social media in seconds. Choose the platform, tone,
          language and let the app create ready-to-use copy.
        </p>

        <form className="generator-form" onSubmit={handleSubmit}>
          <label className="field full-width">
            <span>Post topic</span>
            <textarea
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
              placeholder="Example: New premium cocktail bar in Sofia with disco mood and elegant night vibe"
              rows={5}
            />
          </label>

          <div className="field-grid">
            <label className="field">
              <span>Platform</span>
              <select value={platform} onChange={(event) => setPlatform(event.target.value)}>
                {platforms.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>

            <label className="field">
              <span>Tone</span>
              <select value={tone} onChange={(event) => setTone(event.target.value)}>
                {tones.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>

            <label className="field">
              <span>Language</span>
              <select value={language} onChange={(event) => setLanguage(event.target.value)}>
                {languages.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
          </div>

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={includeHashtags}
              onChange={(event) => setIncludeHashtags(event.target.checked)}
            />
            <span>Include hashtags</span>
          </label>

          <button className="primary-button" disabled={!canGenerate} type="submit">
            {isLoading ? 'Generating...' : 'Generate caption'}
          </button>
        </form>
      </section>

      <section className="result-card">
        <div className="result-header">
          <div>
            <div className="eyebrow">Generated output</div>
            <h2>Your caption</h2>
          </div>
          <button className="secondary-button" onClick={copyResult} disabled={!result} type="button">
            Copy
          </button>
        </div>

        {error && <div className="error-box">{error}</div>}

        {result ? (
          <pre className="caption-output">{result}</pre>
        ) : (
          <div className="empty-state">
            Your generated caption will appear here. Try a clear topic with product, audience and mood.
          </div>
        )}
      </section>
    </main>
  );
}
