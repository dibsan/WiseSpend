import React, { useState, useEffect } from 'react'; 
import './App.css';
import BarcodeScanner from './BarcodeScanner';
import { Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

function App() {
  const [barcode, setBarcode] = useState('');
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Desire');
  const [expiryDate, setExpiryDate] = useState('');
  const [products, setProducts] = useState([]);
  const [scanning, setScanning] = useState(false);
  const [welcome, setWelcome] = useState(true);
  const [expiryAlert, setExpiryAlert] = useState([]);
  const [suggestions, setSuggestions] = useState([]);

  // --- Expiry Alert Logic ---
  const updateExpiryAlert = (productList) => {
    const expiring = productList.filter(p => {
      if (!p.expiryDate) return false;
      const expiry = new Date(p.expiryDate);
      const now = new Date();
      const diff = (expiry - now) / (1000 * 60 * 60 * 24);
      return diff <= 3 && diff >= 0;
    });
    setExpiryAlert(expiring);
  };

  // --- Fetch Products ---
  const fetchProducts = async () => {
    try {
      const res = await fetch('http://localhost:8080/api/products');
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      setProducts(data);
      updateExpiryAlert(data);
    } catch (err) {
      console.error('Failed to fetch products:', err);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  // --- AI Suggestions ---
  useEffect(() => {
    const totalByCategory = {
      Need: products.filter(p => p.category === 'Need').reduce((sum, p) => sum + p.price, 0),
      Want: products.filter(p => p.category === 'Want').reduce((sum, p) => sum + p.price, 0),
      Desire: products.filter(p => p.category === 'Desire').reduce((sum, p) => sum + p.price, 0),
    };

    const newSuggestions = [];
    if (products.length === 0) newSuggestions.push('💬 Add some products to start tracking your spending.');
    if (totalByCategory.Need > totalByCategory.Want + totalByCategory.Desire) newSuggestions.push('✅ Spending wisely on needs.');
    if (totalByCategory.Want > totalByCategory.Need) newSuggestions.push('⚠️ Spending on wants is higher than needs.');
    if (totalByCategory.Desire > totalByCategory.Need) newSuggestions.push('⚠️ High spending on desires. Prioritize essentials.');

    setSuggestions(newSuggestions);
  }, [products]);

  // --- Barcode Scan ---
  const handleScanBarcode = () => setScanning(true);
  const handleBarcodeDetected = (code) => {
    setBarcode(code);
    setScanning(false);
  };

  // --- Add Product ---
  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!barcode || !name || !price || !expiryDate) return;

    const newProduct = {
      barcode,
      name,
      price: parseFloat(price),
      category,
      purchaseDate: new Date().toISOString(),
      expiryDate,
    };

    try {
      const res = await fetch('http://localhost:8080/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct),
      });
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const saved = await res.json();
      const updatedProducts = [...products, saved];
      setProducts(updatedProducts);

      // Update expiry alert and play sound
      const expiring = updatedProducts.filter(p => {
        if (!p.expiryDate) return false;
        const diff = (new Date(p.expiryDate) - new Date()) / (1000 * 60 * 60 * 24);
        return diff <= 3 && diff >= 0;
      });
      setExpiryAlert(expiring);

      if (expiring.length > 0) {
        // Sound plays on user action
        const audio = new Audio('/alert.mp3'); // put alert.mp3 in public folder
        audio.play().catch(err => console.log('Audio play blocked:', err));
      }

      // Reset form
      setBarcode('');
      setName('');
      setPrice('');
      setCategory('Desire');
      setExpiryDate('');
    } catch (err) {
      console.error('Failed to add product:', err);
    }
  };

  // --- Delete Product ---
  const handleDeleteProduct = (idx) => {
    const updatedProducts = products.filter((_, i) => i !== idx);
    setProducts(updatedProducts);
    updateExpiryAlert(updatedProducts);
  };

  // --- Dashboard & Charts ---
  const totalByCategory = {
    Need: products.filter(p => p.category === 'Need').reduce((sum, p) => sum + p.price, 0),
    Want: products.filter(p => p.category === 'Want').reduce((sum, p) => sum + p.price, 0),
    Desire: products.filter(p => p.category === 'Desire').reduce((sum, p) => sum + p.price, 0),
  };
  const totalSpending = totalByCategory.Need + totalByCategory.Want + totalByCategory.Desire;

  const barData = {
    labels: ['Need', 'Want', 'Desire'],
    datasets: [{
      label: 'Spending ($)',
      data: [totalByCategory.Need, totalByCategory.Want, totalByCategory.Desire],
      backgroundColor: ['#27ae60', '#f39c12', '#e74c3c']
    }],
  };

  const pieData = {
    labels: ['Need', 'Want', 'Desire'],
    datasets: [{
      data: [totalByCategory.Need, totalByCategory.Want, totalByCategory.Desire],
      backgroundColor: ['#27ae60', '#f39c12', '#e74c3c']
    }],
  };

  const chartOptions = { responsive: true, plugins: { legend: { position: 'bottom' } } };

  return (
    <div className="main-background">
      {welcome && (
        <div className="welcome-overlay">
          <h1 className="welcome-title">Welcome to WiseSpend</h1>
          <p className="welcome-subtitle">Track products & spending smartly.</p>
          <button className="welcome-btn" onClick={() => setWelcome(false)}>Get Started</button>
        </div>
      )}

      <div className={`card${welcome ? ' blurred' : ''}`}>
        <h1 className="title">Product Tracker</h1>

        {/* Form */}
        <form className="form-row" onSubmit={handleAddProduct}>
          <input type="date" className="inputField" value={expiryDate} onChange={e => setExpiryDate(e.target.value)} required />
          <input className="inputField" placeholder="Barcode" value={barcode} onChange={e => setBarcode(e.target.value)} required />
          <input className="inputField" placeholder="Product Name" value={name} onChange={e => setName(e.target.value)} required />
          <input className="inputField" placeholder="Price" type="number" min="0" value={price} onChange={e => setPrice(e.target.value)} required />
          <select className="inputField" value={category} onChange={e => setCategory(e.target.value)}>
            <option value="Need">Need</option>
            <option value="Want">Want</option>
            <option value="Desire">Desire</option>
          </select>
          <button type="button" className="primaryBtn" onClick={handleScanBarcode}>Scan Barcode</button>
          <button type="submit" className="secondaryBtn">Add Product</button>
        </form>

        {/* Expiry Alerts */}
        {expiryAlert.length > 0 && (
          <div className="ai-suggestion-box">
            <h2>⚠️ Expiry Alerts</h2>
            {expiryAlert.map((p, idx) => (
              <p key={idx} className="suggestion-text">
                Product <b>{p.name}</b> expires on {new Date(p.expiryDate).toLocaleDateString()}
              </p>
            ))}
          </div>
        )}

        {/* Scanner Modal */}
        {scanning && (
          <div className="modal-overlay">
            <div className="modal-box">
              <BarcodeScanner onDetected={handleBarcodeDetected} />
              <button className="cancelBtn" onClick={() => setScanning(false)}>Cancel</button>
            </div>
          </div>
        )}

        {/* Dashboard */}
        <div className="dashboard-grid">
          <div className="dashboard-section"><h2>Total Spending</h2><p className="summary-amount">${totalSpending}</p></div>
          <div className="dashboard-section"><h2>Needs</h2><p>${totalByCategory.Need}</p></div>
          <div className="dashboard-section"><h2>Wants</h2><p>${totalByCategory.Want}</p></div>
          <div className="dashboard-section"><h2>Desires</h2><p>${totalByCategory.Desire}</p></div>
        </div>

        {/* Charts */}
        <div className="charts-container">
          <div className="bar-chart-small">
            <h2>Bar Chart</h2>
            <Bar data={barData} options={chartOptions} />
          </div>
          <div className="pie-chart-small">
            <h2>Pie Chart</h2>
            <Pie data={pieData} options={{ ...chartOptions, maintainAspectRatio: false }} />
          </div>
        </div>

        {/* AI Suggestions */}
        <div className="ai-suggestion-box">
          <h2>AI Suggestions</h2>
          {suggestions.length === 0 ? <p className="suggestion-text">💬 No suggestions yet.</p> :
            suggestions.map((s, idx) => <p key={idx} className="suggestion-text">{s}</p>)}
        </div>

        {/* Product List */}
        <div className="product-list">
          <h2>My Purchases</h2>
          {products.length === 0 ? <p className="empty-msg">No products added yet.</p> :
            <ul>
              {products.map((p, idx) => (
                <li key={idx}>
                  <span className="p-name">{p.name}</span>
                  <span className="p-price">${p.price}</span>
                  <span className={`p-cat ${p.category.toLowerCase()}`}>{p.category}</span>
                  <button className="deleteBtn" onClick={() => handleDeleteProduct(idx)} title="Remove">×</button>
                </li>
              ))}
            </ul>}
        </div>
      </div>
    </div>
  );
}

export default App;
