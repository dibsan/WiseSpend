// MyBarChart.js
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

const data = {
  labels: ['Need', 'Want', 'Desire'],
  datasets: [
    {
      label: 'Total Spending',
      data: [100, 50, 30], // Example data
      backgroundColor: ['#3e95cd', '#8e5ea2', '#3cba9f']
    }
  ]
};

const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top'
    },
    title: {
      display: true,
      text: 'Spending by Category'
    }
  }
};

function MyBarChart() {
  return (
    <div>
      <h2>Test Bar Chart</h2>
      <Bar data={data} options={options} />
    </div>
  );
}

export default MyBarChart;