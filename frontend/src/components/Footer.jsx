import React from 'react';
import { Layout, Button } from 'antd';
import { Link } from 'react-router-dom';

const { Footer } = Layout;

const FooterComponent = () => {
  return (
    <Footer style={{ textAlign: 'center', background: '#002140', color: '#fff', padding: '40px 20px' }}>
      <div style={{ marginBottom: '20px' }}>
        <h3>Arogya Hospitals Lanka</h3>
        <p>123 Health Avenue, Colombo, Sri Lanka</p>
      </div>
      <div style={{ marginBottom: '20px' }}>
        <Link to="/admin">
          <Button ghost>Admin Access</Button>
        </Link>
      </div>
      <div>
        ©{new Date().getFullYear()} Arogya Hospitals Lanka. All Rights Reserved.
      </div>
    </Footer>
  );
};

export default FooterComponent;
