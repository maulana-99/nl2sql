'use client';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { SchemaDialog } from "@/components/SchemaDialog";

type QueryResult = {
  type: 'select' | 'write';
  sql: string;
  rows?: any[];
  rowCount?: number;
};

export default function Home() {
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<QueryResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch('/api/nl2sql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const [showSchema, setShowSchema] = useState(false);

  return (
    <main className="max-w-2xl mx-auto p-4 space-y-4 pt-20">
      <div className="flex justify-center">
        <img src="/logo2.svg" alt="Logo" className="h-16 w-auto" />
      </div>

      <Card>
        <CardContent className="p-4 space-y-2">
          <h1 className="text-xl font-bold text-center">Natural Language ke SQL</h1>
          <div className="relative">
            <Input
              placeholder="Contoh: Tampilkan semua produk"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="pr-10"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground group cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <title>Tooltip</title>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M12 20c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z" />
              </svg>
              <div className="absolute top-full mt-1 right-0 w-64 text-xs bg-white border border-gray-300 rounded-md shadow-lg p-2 hidden group-hover:block z-10">
                Hanya mendukung perintah CRUD data.<br />
                Tidak bisa CRUD tabel.
              </div>
            </div>
          </div>

          <Button onClick={submit} disabled={loading} className="w-full">
            {loading ? 'Memproses...' : 'Kirim'}
          </Button>

          <Button variant="outline" onClick={() => setShowSchema(true)} className="w-full">
            Lihat Schema
          </Button>
        </CardContent>

      </Card>

      {error && <div className="text-red-600">{error}</div>}

      {result && (
        <Card>
          <CardContent className="p-4 space-y-2">
            <div>
              <label className="font-semibold">SQL :</label>
              <Textarea readOnly value={result.sql} />
            </div>

            {result.type === 'select' && result.rows && (
              <div className="overflow-x-auto">
                <table className="table-auto w-full text-sm border">
                  <thead>
                    <tr>
                      {Object.keys(result.rows[0] || {}).map((col) => (
                        <th key={col} className="border px-2 py-1 text-left">{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {result.rows.map((row, i) => (
                      <tr key={i}>
                        {Object.values(row).map((val, j) => (
                          <td key={j} className="border px-2 py-1">{String(val)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {result.type === 'write' && (
              <div className="text-green-600">
                Query berhasil. Baris terpengaruh: {result.rowCount}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <SchemaDialog open={showSchema} onOpenChange={setShowSchema} />

    </main>
  );
}
