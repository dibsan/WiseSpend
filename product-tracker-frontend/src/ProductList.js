import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const ProductList = ({ products }) => {
  const grouped = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + p.price;
    return acc;
  }, {});

  const data = {
    labels: ['Need', 'Want', 'Desire'],
    datasets: [
      {
        label: 'Total Spending',
        data: [grouped.NEED || 0, grouped.WANT || 0, grouped.DESIRE || 0],
        backgroundColor: ['#3e95cd', '#8e5ea2', '#3cba9f']
      }
    ]
  };

  return (
    <div>
      <Bar data={data} />
      {products.length > 0 && (
        <table className="product-list-table">
          <thead>
            <tr>
              <th>Barcode</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Purchase Date</th>
              <th>Expiry Date</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, idx) => (
              <tr key={idx}>
                <td>{p.barcode}</td>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>₹{p.price.toFixed(2)}</td>
                <td>{p.purchaseDate}</td>
                <td>{p.expiryDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ProductList;