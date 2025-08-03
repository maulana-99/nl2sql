'use client';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export function SchemaDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const schema = [
    {
      table: "users",
      columns: ["id", "name", "email", "password", "role"],
    },
    {
      table: "customers",
      columns: ["id", "name", "phone", "email"],
    },
    {
      table: "categories",
      columns: ["id", "name"],
    },
    {
      table: "products",
      columns: ["id", "name", "category_id", "price", "stock"],
    },
    {
      table: "orders",
      columns: ["id", "user_id", "customer_id", "order_date", "total_amount", "status"],
    },
    {
      table: "order_items",
      columns: ["id", "order_id", "product_id", "quantity", "unit_price", "subtotal"],
    },
    {
      table: "payments",
      columns: ["id", "order_id", "payment_method", "paid_amount", "paid_at"],
    },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Database Schema</DialogTitle>
        </DialogHeader>

        <div className="max-h-[500px] overflow-y-auto">
          <table className="w-full text-sm border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border px-2 py-1 text-left">Tabel</th>
                <th className="border px-2 py-1 text-left">Kolom</th>
              </tr>
            </thead>
            <tbody>
              {schema.map(({ table, columns }) => (
                <tr key={table}>
                  <td className="border px-2 py-1 font-semibold align-top">{table}</td>
                  <td className="border px-2 py-1">
                    <ul className="list-disc pl-4">
                      {columns.map((col) => (
                        <li key={col}>{col}</li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DialogContent>
    </Dialog>
  );
}
