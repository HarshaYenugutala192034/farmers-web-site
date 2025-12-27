
// DonationForm.js
import React, { useState } from 'react';
function DonationForm({ categories, recipients, onAddRequest }) {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedRecipient, setSelectedRecipient] = useState('');
  const [quantity, setQuantity] = useState('');
  const [description, setDescription] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedCategory || !selectedRecipient || !quantity || !description) {
      alert('Please fill in all fields.');
      return;
    }
    const newRequest = {
      recipient_id: parseInt(selectedRecipient),
      category_id: parseInt(selectedCategory),
      quantity: parseInt(quantity),
      description,
    };
    onAddRequest(newRequest);
    setSelectedCategory('');
    setSelectedRecipient('');
    setQuantity('');
    setDescription('');
    alert('Donation request submitted successfully!');
  };
  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>Donate Food</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label htmlFor="category" style={{ display: 'block', marginBottom: '5px' }}>Food Category:</label>
          <select
            id="category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
          >
            <option value="">Select a category</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.category}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="recipient" style={{ display: 'block', marginBottom: '5px' }}>Recipient:</label>
          <select
            id="recipient"
            value={selectedRecipient}
            onChange={(e) => setSelectedRecipient(e.target.value)}
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
          >
            <option value="">Select a recipient</option>
            {recipients.map(rec => (
              <option key={rec.id} value={rec.id}>{rec.name} ({rec.location})</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="quantity" style={{ display: 'block', marginBottom: '5px' }}>Quantity:</label>
          <input
            type="number"
            id="quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            min="1"
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
          />
        </div>
        <div>
          <label htmlFor="description" style={{ display: 'block', marginBottom: '5px' }}>Description:</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="4"
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
          ></textarea>
        </div>
        <button type="submit" style={{ padding: '10px 15px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Submit Donation</button>
      </form>
    </div>
  );
}