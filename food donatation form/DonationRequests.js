import React from 'react';
function DonationRequests({ requests, getCategoryName, getRecipientName }) {
  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2>Active Donation Requests</h2>
      {requests.length === 0 ? (
        <p>No active donation requests at the moment. Check back later!</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {requests.map(request => (
            <div key={request.id} style={{ border: '1px solid #eee', borderRadius: '8px', padding: '15px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <h3>Request ID: {request.id}</h3>
              <p><strong>Recipient:</strong> {getRecipientName(request.recipient_id)}</p>
              <p><strong>Category:</strong> {getCategoryName(request.category_id)}</p>
              <p><strong>Quantity:</strong> {request.quantity}</p>
              <p><strong>Description:</strong> {request.description}</p>
              <p><strong>Status:</strong> <span style={{ fontWeight: 'bold', color: request.status === 'pending' ? 'orange' : 'green' }}>{request.status}</span></p>
              <button style={{ padding: '8px 12px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginTop: '10px' }}>
                Fulfill Request
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
