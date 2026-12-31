import type { SizeChart } from '@/lib/products';

export default function SizeTable({ chart }: { chart: SizeChart }) {
  return (
    <div className="table-scroll">
      <table className="size-table">
        <thead>
          <tr><th scope="col">Size</th>{chart.columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr>
        </thead>
        <tbody>
          {chart.rows.map(([size, ...values]) => (
            <tr key={size}><th scope="row">{size}</th>{values.map((value, index) => <td key={index}>{value}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
