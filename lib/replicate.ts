import axios from 'axios';

const replicate = axios.create({
  baseURL: 'https://api.replicate.com/v1/predictions',
  headers: {
    Authorization: `Token ${process.env.REPLICATE_API_TOKEN}`,
    'Content-Type': 'application/json'
  }
});

const SCHEMA_CONTEXT = `
Tabel:
- users(id, name, email, password, role)
- customers(id, name, phone, email)
- categories(id, name)
- products(id, name, category_id, price, stock)
- orders(id, user_id, customer_id, order_date, total_amount, status)
- order_items(id, order_id, product_id, quantity, unit_price, subtotal)
- payments(id, order_id, payment_method, paid_amount, paid_at)
Gunakan PostgreSQL syntax.
`;

export async function translateToSQL(nl: string): Promise<string> {
  const prompt = `Ubah pertanyaan menjadi SQL query.\n${SCHEMA_CONTEXT}\nPertanyaan:\n${nl}\nJawaban hanya berupa SQL query.`;

  const { data } = await replicate.post('', {
    version: process.env.GRANITE_MODEL_VERSION,
    input: {
      prompt,
      max_tokens: 300,
      temperature: 0.2
    }
  });

  const predictionUrl = data.urls.get;

  let result;
  do {
    await new Promise(r => setTimeout(r, 2000));
    result = await axios.get(predictionUrl, {
      headers: { Authorization: `Token ${process.env.REPLICATE_API_TOKEN}` }
    });
  } while (result.data.status !== 'succeeded' && result.data.status !== 'failed');

  const outputRaw = result.data.output;
  const raw = Array.isArray(outputRaw) ? outputRaw.join('') : String(outputRaw);
  const sqlOnly = raw.split(/Explanation:/i)[0].trim();

  return sqlOnly;
}
