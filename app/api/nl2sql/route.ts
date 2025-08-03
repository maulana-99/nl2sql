import { translateToSQL } from '@/lib/replicate';
import db from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { question } = await req.json();

  if (!question) {
    return NextResponse.json({ error: 'Missing question' }, { status: 400 });
  }

  try {
    const sql = await translateToSQL(question);
    const lower = sql.toLowerCase();

    if (lower.startsWith('select')) {
      const rows = (await db.query(sql)).rows;
      return NextResponse.json({ type: 'select', sql, rows });
    } else if (lower.startsWith('insert') || lower.startsWith('update') || lower.startsWith('delete')) {
      const result = await db.query(sql);
      return NextResponse.json({ type: 'write', sql, rowCount: result.rowCount });
    } else {
      return NextResponse.json({ error: 'Unsupported SQL type', sql }, { status: 400 });
    }
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
