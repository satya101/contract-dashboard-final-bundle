import React, { useState, useRef } from 'react';
import UploadZone from './components/UploadZone';
import AuditSection from './components/AuditSection';
import { uploadFile, parseContract } from './services/API';

export default function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [summary, setSummary] = useState(null);
  const resultsRef = useRef(null);

  const handleFileSelected = async (file) => {
    setError('');
    setSummary(null);
    setLoading(true);
    try {
      const uploadRes = await uploadFile(file);
      const fileRef = uploadRes?.file_path || uploadRes?.fileUrl || uploadRes?.id || uploadRes?.path;
      let parsed = uploadRes?.summary ? uploadRes : null;
      if (!parsed) {
        parsed = await parseContract(fileRef);
      }
      const s = parsed?.summary || parsed?.data || parsed || [];
      setSummary(s);
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
    } catch (e) {
      console.error(e);
      setError('Failed to upload or parse the file.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-6">Contract Dashboard</h1>

      {!summary && (
        <UploadZone onSelectFile={handleFileSelected} disabled={loading} />
      )}

      {loading && (
        <div className="mt-10 flex items-center gap-3 text-gray-600">
          <div className="h-5 w-5 rounded-full border-2 border-blue-600 border-t-transparent animate-spin" />
          <span>Processing your contract…</span>
        </div>
      )}

      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded">{error}</div>
      )}

      {summary && (
        <div ref={resultsRef} className="mt-10">
          <AuditSection summary={summary} onReset={() => setSummary(null)} />
        </div>
      )}
    </div>
  );
}
