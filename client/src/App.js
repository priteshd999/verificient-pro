import React, { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [data, setData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchData = () => {
    axios.get('http://localhost:5000/api/data')
      .then(res => setData(res.data))
      .catch(err => console.error("Connection failed"));
  };

  useEffect(() => { fetchData(); }, []);

  // New Function: Handles the "Mark Done" button click
  const handleUpdate = (id) => {
    axios.post(`http://localhost:5000/api/update/${id}`)
      .then(() => {
        alert("Task updated successfully!");
        fetchData(); // Refresh the list from the server
      })
      .catch(err => console.error(err));
  };

  const filteredData = data.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.tech.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1000px', margin: 'auto', backgroundColor: '#fff', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
        <h1 style={{ color: '#003a8c' }}>Verificient Training & Placement Portal</h1>
        <p><strong>Internship Commencement:</strong> December 20, 2025</p>
        
        <input 
          type="text" 
          placeholder="Search by module..."
          style={{ width: '100%', padding: '12px', marginBottom: '20px', borderRadius: '8px', border: '1px solid #d9d9d9' }}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#fafafa', borderBottom: '2px solid #f0f0f0', textAlign: 'left' }}>
              <th style={{ padding: '12px' }}>Module / Task</th>
              <th style={{ padding: '12px' }}>Technology</th>
              <th style={{ padding: '12px' }}>Status</th>
              <th style={{ padding: '12px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map(item => (
              <tr key={item.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                <td style={{ padding: '12px' }}>{item.name}</td>
                <td style={{ padding: '12px' }}>{item.tech}</td>
                <td style={{ padding: '12px' }}>
                  <span style={{ 
                    padding: '4px 12px', borderRadius: '4px', fontSize: '0.85rem', fontWeight: 'bold',
                    backgroundColor: item.status === 'Completed' ? '#f6ffed' : '#fff7e6',
                    color: item.status === 'Completed' ? '#52c41a' : '#faad14',
                    border: `1px solid ${item.status === 'Completed' ? '#b7eb8f' : '#ffd591'}`
                  }}>
                    {item.status}
                  </span>
                </td>
                <td style={{ padding: '12px' }}>
                  {item.status !== 'Completed' && (
                    <button 
                      onClick={() => handleUpdate(item.id)}
                      style={{ backgroundColor: '#1890ff', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}
                    >
                      Mark Done
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;