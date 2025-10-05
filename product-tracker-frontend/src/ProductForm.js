// import React, { useState } from 'react';
// import axios from 'axios';

// const ProductForm = ({ onAdd }) => {
//   const [barcode, setBarcode] = useState('');
//   const [name, setName] = useState('');
//   const [category, setCategory] = useState('NEED');
//   const [price, setPrice] = useState('');
//   const [purchaseDate, setPurchaseDate] = useState('');
//   const [expiryDate, setExpiryDate] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const product = { barcode, name, category, price: parseFloat(price), purchaseDate, expiryDate };
//     try {
//       const response = await axios.post('http://localhost:8080/api/products', product);
//       onAdd(response.data);
//       setBarcode(''); setName(''); setCategory('NEED'); setPrice(''); setPurchaseDate(''); setExpiryDate('');
//     } catch (error) {
//       console.error(error);
//       alert('Failed to add product');
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="product-form">
//       <input placeholder="Barcode" value={barcode} onChange={e => setBarcode(e.target.value)} required />
//       <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
//       <select value={category} onChange={e => setCategory(e.target.value)}>
//         <option value="NEED">Need</option>
//         <option value="WANT">Want</option>
//         <option value="DESIRE">Desire</option>
//       </select>
//       <input type="number" step="0.01" placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} required />
//       <input type="date" value={purchaseDate} onChange={e => setPurchaseDate(e.target.value)} required />
//       <input type="date" value={expiryDate} onChange={e => setExpiryDate(e.target.value)} required />
//       <button type="submit">Add Product</button>
//     </form>
//   );
// };




// export default ProductForm;
import React, { useState } from 'react';
import BarcodeScanner from './BarcodeScanner';

const ProductForm = ({ onAdd }) => {
  const [barcode, setBarcode] = useState('');
  const [scanning, setScanning] = useState(false);
  // Other states...

  const handleDetected = (code) => {
    setBarcode(code);
    setScanning(false);
    alert('Barcode scanned: ' + code);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (barcode.trim() === '') {
      alert('Please enter or scan a barcode');
      return;
    }
    onAdd(barcode);
    setBarcode('');
  };

  return (
    <div>
      {scanning ? (
        <BarcodeScanner onDetected={handleDetected} />
      ) : (
        <form onSubmit={handleSubmit}>
          <input
            placeholder="Barcode"
            value={barcode}
            onChange={e => setBarcode(e.target.value)}
            required
          />
          <button type="button" onClick={() => setScanning(true)}>Scan Barcode</button>
          {/* Rest of form controls */}
          <button type="submit">Add Product</button>
        </form>
      )}
    </div>
  );
};

export default ProductForm;
