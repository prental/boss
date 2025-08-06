const products = [
  { symbol: 'BTC', spread: '0.08', bid: '54.24', ask: '54.16' },
  { symbol: 'AAPL', spread: '0.70', bid: '188.40', ask: '187.70' },
];

export default function ProductGrid() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto">
        <h3 className="text-2xl font-semibold mb-4">Featured Products</h3>
        <table className="w-full bg-white shadow rounded">
          <thead><tr>
            <th>Symbol</th><th>Spread</th><th>Bid</th><th>Ask</th>
          </tr></thead>
          <tbody>
            {products.map(p => (
              <tr key={p.symbol} className="border-t">
                <td>{p.symbol}</td><td>{p.spread}</td>
                <td>{p.bid}</td><td>{p.ask}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
