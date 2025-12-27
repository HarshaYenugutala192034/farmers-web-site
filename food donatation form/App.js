import React, { useState } from 'react';
import './App.css';
const userData = [
  { id: 1, name: 'John Doe', email: 'john@example.com', type: 'donor', location: 'New York' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', type: 'recipient', location: 'Old Age Home A' },
  { id: 3, name: 'Peter Jones', email: 'peter@example.com', type: 'donor', location: 'Los Angeles' },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', type: 'recipient', location: 'Roadside Area B' },
];
const donationCategories = [
  { id: 1, category: 'Cooked Meals' },
  { id: 2, category: 'Groceries' },
  { id: 3, category: 'Packaged Food' },
  { id: 4, category: 'Fresh Produce' },
];
const initialDonationRequests = [
  { id: 1, recipient_id: 2, category_id: 1, quantity: 50, status: 'pending', description: 'Hot meals for 50 residents' },
  { id: 2, recipient_id: 4, category_id: 2, quantity: 20, status: 'fulfilled', description: 'Basic groceries for 20 people' },
  { id: 3, recipient_id: 2, category_id: 3, quantity: 100, status: 'pending', description: 'Packaged snacks for residents' },
  { id: 4, recipient_id: 4, category_id: 4, quantity: 15, status: 'pending', description: 'Fresh fruits for daily consumption' },
];
function App() {
  const [activePage, setActivePage] = useState('home');
  const [donationRequests, setDonationRequests] = useState(initialDonationRequests);
  const addDonationRequest = (newRequest) => {
    const newId = donationRequests.length > 0 ? Math.max(...donationRequests.map(req => req.id)) + 1 : 1;
    setDonationRequests([...donationRequests, { ...newRequest, id: newId, status: 'pending' }]);
    setActivePage('requests');
  };
  const getCategoryName = (categoryId) => {
    const category = donationCategories.find(cat => cat.id === categoryId);
    return category ? category.category : 'Unknown';
  };
  const getRecipientName = (recipientId) => {
    const recipient = userData.find(user => user.id === recipientId && user.type === 'recipient');
    return recipient ? recipient.name : 'Unknown Recipient';
  };
  return (
    <div className="App">
      <header className="App-header">
        <h1>Food Donation Platform</h1>
        <nav>
          <button onClick={() => setActivePage('home')}>Home</button>
          <button onClick={() => setActivePage('donate')}>Donate Food</button>
          <button onClick={() => setActivePage('requests')}>View Requests</button>
        </nav>
      </header>
      <main className="App-main">
        {activePage === 'home' && <HomePage />}
        {activePage === 'donate' && (
          <DonationForm
            categories={donationCategories}
            recipients={userData.filter(user => user.type === 'recipient')}
            onAddRequest={addDonationRequest}
          />
        )}
        {activePage === 'requests' && (
          <DonationRequests
            requests={donationRequests}
            getCategoryName={getCategoryName}
            getRecipientName={getRecipientName}
          />
        )}
      </main>
      <footer className="App-footer">
        <p>© 2023 Food Donation Platform. All rights reserved.</p>
      </footer>
    </div>
  );
}