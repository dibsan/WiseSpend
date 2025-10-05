import React from 'react';
import { Bar } from 'react-chartjs-2';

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
            <h3>Spending by Category</h3>
            <Bar data={data} />
            <h3>Products</h3>
            <ul>
                {products.map(p => (
                    <li key={p.id}>{p.name} - {p.category} - ${p.price.toFixed(2)}</li>
                ))}
            </ul>
        </div>
    );
};

export default ProductList;
