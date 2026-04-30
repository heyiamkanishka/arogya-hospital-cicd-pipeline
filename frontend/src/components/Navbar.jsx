import React from 'react';
import { Layout, Menu, Button } from 'antd';
import { Link } from 'react-router-dom';

const { Header } = Layout;

const Navbar = () => {
  const items = [
    { key: '1', label: <Link to="/">Home</Link> },
    { key: '2', label: 'Services' },
    { key: '3', label: 'Facilities' },
    { key: '4', label: 'Channeling' },
    { key: '5', label: 'Clinic' },
    { key: '6', label: 'Careers' },
  ];

  return (
    <Header style={{ display: 'flex', alignItems: 'center', background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', padding: '0 50px' }}>
      <div className="logo" style={{ fontSize: '24px', fontWeight: 'bold', color: '#1890ff', marginRight: '40px' }}>
        <Link to="/" style={{ color: 'inherit' }}>Arogya Hospitals Lanka</Link>
      </div>
      <Menu
        mode="horizontal"
        defaultSelectedKeys={['1']}
        items={items}
        style={{ flex: 1, minWidth: 0, borderBottom: 'none' }}
      />
      <div className="nav-actions">
        <Link to="/admin">
          <Button type="primary" size="large" style={{ marginLeft: '16px' }}>
            Admin
          </Button>
        </Link>
      </div>
    </Header>
  );
};

export default Navbar;
