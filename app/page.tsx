'use client';

import { useState } from 'react';

interface InstagramPage {
  id: number;
  username: string;
  displayName: string;
  followers: string;
  description: string;
  category: string;
  location: string;
  website?: string;
  email?: string;
}

export default function Home() {
  const [leads, setLeads] = useState<InstagramPage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchLeads = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/leads');
      if (!response.ok) throw new Error('Failed to fetch leads');
      const data = await response.json();
      setLeads(data.leads);
    } catch (err) {
      setError('Failed to load leads. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const exportToCSV = () => {
    const headers = ['Username', 'Display Name', 'Followers', 'Category', 'Location', 'Description', 'Website', 'Email'];
    const rows = leads.map(lead => [
      lead.username,
      lead.displayName,
      lead.followers,
      lead.category,
      lead.location,
      lead.description,
      lead.website || '',
      lead.email || ''
    ]);

    const csv = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'beauty-startup-leads.csv';
    a.click();
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Indian Beauty Startups Lead Generator
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Discover 50 Indian beauty product startups on Instagram
          </p>
          <button
            onClick={fetchLeads}
            disabled={loading}
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-pink-600 hover:to-purple-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
          >
            {loading ? 'Loading Leads...' : 'Generate Leads'}
          </button>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-8">
            {error}
          </div>
        )}

        {leads.length > 0 && (
          <>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                Found {leads.length} Beauty Startups
              </h2>
              <button
                onClick={exportToCSV}
                className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-colors shadow"
              >
                Export to CSV
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {leads.map((lead) => (
                <div
                  key={lead.id}
                  className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border border-gray-100"
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {lead.displayName.charAt(0)}
                    </div>
                    <div className="ml-4">
                      <h3 className="font-bold text-lg text-gray-900">
                        {lead.displayName}
                      </h3>
                      <a
                        href={`https://instagram.com/${lead.username}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-pink-600 hover:text-pink-700 text-sm"
                      >
                        @{lead.username}
                      </a>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center">
                      <span className="font-semibold text-gray-700 w-24">Followers:</span>
                      <span className="text-gray-600">{lead.followers}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="font-semibold text-gray-700 w-24">Category:</span>
                      <span className="text-gray-600">{lead.category}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="font-semibold text-gray-700 w-24">Location:</span>
                      <span className="text-gray-600">{lead.location}</span>
                    </div>
                    {lead.website && (
                      <div className="flex items-center">
                        <span className="font-semibold text-gray-700 w-24">Website:</span>
                        <a
                          href={lead.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-700 truncate"
                        >
                          {lead.website}
                        </a>
                      </div>
                    )}
                    {lead.email && (
                      <div className="flex items-center">
                        <span className="font-semibold text-gray-700 w-24">Email:</span>
                        <a
                          href={`mailto:${lead.email}`}
                          className="text-blue-600 hover:text-blue-700 truncate"
                        >
                          {lead.email}
                        </a>
                      </div>
                    )}
                  </div>

                  <p className="mt-4 text-gray-600 text-sm line-clamp-3">
                    {lead.description}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}

        {!loading && leads.length === 0 && (
          <div className="text-center text-gray-500 mt-12">
            <p className="text-lg">Click the button above to generate leads</p>
          </div>
        )}
      </div>
    </main>
  );
}
