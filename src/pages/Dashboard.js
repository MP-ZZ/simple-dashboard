import React from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

const Dashboard = () => {
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <div style={{ flex: 1 }}>
        <Header />
        <div style={{ padding: 20 }}>
          <h2>Dashboard</h2>
          <p>Usuarios: 5</p>
          <p>Productos: 12</p>
          <p>Ventas: 3</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
