import React from 'react';
import { Card, Row, Col } from 'antd';
import {
  HeartOutlined,
  DashboardOutlined,
  MedicineBoxOutlined,
  SafetyOutlined,
  AlertOutlined,
  BugOutlined,
  ExperimentOutlined,
  RestOutlined,
  SkinOutlined,
  TrophyOutlined,
  CarOutlined,
  TeamOutlined
} from '@ant-design/icons';

const services = [
  { id: 1, title: 'Heart', desc: 'Advanced cardiology care.', icon: <HeartOutlined style={{ fontSize: '32px', color: '#f5222d' }} /> },
  { id: 2, title: 'Brain & Spine', desc: 'Neurology and neurosurgery.', icon: <DashboardOutlined style={{ fontSize: '32px', color: '#1890ff' }} /> },
  { id: 3, title: 'Bone Marrow', desc: 'Expert bone marrow transplants.', icon: <MedicineBoxOutlined style={{ fontSize: '32px', color: '#52c41a' }} /> },
  { id: 4, title: 'Stroke', desc: 'Emergency stroke treatments.', icon: <AlertOutlined style={{ fontSize: '32px', color: '#fa8c16' }} /> },
  { id: 5, title: 'Radiology', desc: 'State-of-the-art imaging.', icon: <SafetyOutlined style={{ fontSize: '32px', color: '#13c2c2' }} /> },
  { id: 6, title: 'Mother & Baby', desc: 'Comprehensive maternity care.', icon: <TeamOutlined style={{ fontSize: '32px', color: '#eb2f96' }} /> },
  { id: 7, title: 'Kidney', desc: 'Renal care and dialysis.', icon: <BugOutlined style={{ fontSize: '32px', color: '#722ed1' }} /> },
  { id: 8, title: 'Urology', desc: 'Specialized urological services.', icon: <ExperimentOutlined style={{ fontSize: '32px', color: '#2f54eb' }} /> },
  { id: 9, title: 'Cancer', desc: 'Oncology and radiation.', icon: <RestOutlined style={{ fontSize: '32px', color: '#8c8c8c' }} /> },
  { id: 10, title: 'IVF', desc: 'Fertility and reproductive medicine.', icon: <SkinOutlined style={{ fontSize: '32px', color: '#eb2f96' }} /> },
  { id: 11, title: 'Visa Medicals', desc: 'Certified medical examinations.', icon: <CarOutlined style={{ fontSize: '32px', color: '#faad14' }} /> },
  { id: 12, title: 'Breast Cancer', desc: 'Breast cancer screening.', icon: <TrophyOutlined style={{ fontSize: '32px', color: '#f5222d' }} /> },
];

const ServicesGrid = () => {
  return (
    <div style={{ padding: '60px 40px', background: '#fff' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '2.5rem', color: '#333' }}>Our Centers of Excellence</h2>
        <p style={{ color: '#666', fontSize: '1.1rem' }}>World-class medical specialties bringing you the best care.</p>
      </div>
      <Row gutter={[24, 24]}>
        {services.map(service => (
          <Col xs={24} sm={12} md={8} lg={6} key={service.id}>
            <Card
              hoverable
              style={{ textAlign: 'center', borderRadius: '12px', height: '100%' }}
              bodyStyle={{ padding: '30px 20px' }}
            >
              <div style={{ marginBottom: '20px' }}>{service.icon}</div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>{service.title}</h3>
              <p style={{ color: '#777' }}>{service.desc}</p>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default ServicesGrid;
