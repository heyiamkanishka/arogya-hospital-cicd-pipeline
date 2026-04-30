import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, Space, message, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import axios from 'axios';

const Admin = () => {
  const [doctors, setDoctors] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [form] = Form.useForm();

  const fetchDoctors = async () => {
    try {
      const res = await axios.get('/api/doctors');
      setDoctors(res.data);
    } catch (err) {
      message.error('Failed to fetch doctors');
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const showModal = (doctor = null) => {
    setEditingDoctor(doctor);
    if (doctor) {
      form.setFieldsValue(doctor);
    } else {
      form.resetFields();
    }
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setEditingDoctor(null);
  };

  const handleFinish = async (values) => {
    try {
      if (editingDoctor) {
        await axios.put(`/api/doctors/${editingDoctor._id}`, values);
        message.success('Doctor updated successfully');
      } else {
        await axios.post('/api/doctors', values);
        message.success('Doctor created successfully');
      }
      setIsModalVisible(false);
      fetchDoctors();
    } catch (err) {
      message.error('Failed to save doctor');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/doctors/${id}`);
      message.success('Doctor deleted successfully');
      fetchDoctors();
    } catch (err) {
      message.error('Failed to delete doctor');
    }
  };

  const columns = [
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Specialization', dataIndex: 'specialization', key: 'specialization' },
    { title: 'Availability', dataIndex: 'availability', key: 'availability' },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space size="middle">
          <Button type="primary" icon={<EditOutlined />} onClick={() => showModal(record)}>
            Edit
          </Button>
          <Popconfirm
            title="Are you sure completely delete this doctor?"
            onConfirm={() => handleDelete(record._id)}
            okText="Yes"
            cancelText="No"
          >
            <Button danger icon={<DeleteOutlined />}>
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: '40px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ margin: 0 }}>Doctor Management System</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => showModal()}>
          Add Doctor
        </Button>
      </div>

      <Table 
        columns={columns} 
        dataSource={doctors} 
        rowKey="_id" 
        bordered 
        pagination={{ pageSize: 8 }}
      />

      <Modal
        title={editingDoctor ? 'Edit Doctor' : 'Create Doctor'}
        open={isModalVisible}
        onCancel={handleCancel}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Form.Item name="name" label="Doctor Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="specialization" label="Specialization" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="availability" label="Availability (e.g., Mon-Fri 9AM-5PM)" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item style={{ textAlign: 'right', marginBottom: 0 }}>
            <Space>
              <Button onClick={handleCancel}>Cancel</Button>
              <Button type="primary" htmlType="submit">
                {editingDoctor ? 'Update' : 'Create'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Admin;
