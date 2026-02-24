import { useEffect, useState } from 'react';
import { Button, Card, Col, Form, Row, Table } from 'react-bootstrap';
import api from '../services/api';

const ManagementPage = ({ title, endpoint, fields, rowLabel }) => {
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  const fetchItems = async () => {
    const { data } = await api.get(endpoint);
    setItems(data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const resetForm = () => {
    setFormData({});
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`${endpoint}/${editingId}`, formData);
      } else {
        await api.post(endpoint, formData);
      }
      setMessage('Saved successfully');
      resetForm();
      fetchItems();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleEdit = (item) => {
    setEditingId(item._id);
    setFormData(item);
  };

  const handleDelete = async (id) => {
    await api.delete(`${endpoint}/${id}`);
    fetchItems();
  };

  return (
    <Row>
      <Col md={4}>
        <Card className="mb-3">
          <Card.Body>
            <Card.Title>{title}</Card.Title>
            <Form onSubmit={handleSubmit}>
              {fields.map((field) => (
                <Form.Group key={field.name} className="mb-2">
                  <Form.Label>{field.label}</Form.Label>
                  {field.type === 'select' ? (
                    <Form.Select
                      value={formData[field.name] || ''}
                      onChange={(e) => handleChange(field.name, field.cast ? field.cast(e.target.value) : e.target.value)}
                      required
                    >
                      <option value="">Select {field.label}</option>
                      {field.options.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </Form.Select>
                  ) : (
                    <Form.Control
                      type={field.type}
                      value={formData[field.name] || ''}
                      onChange={(e) => handleChange(field.name, field.cast ? field.cast(e.target.value) : e.target.value)}
                      required
                    />
                  )}
                </Form.Group>
              ))}
              <div className="d-flex gap-2">
                <Button type="submit">{editingId ? 'Update' : 'Add'}</Button>
                <Button variant="secondary" onClick={resetForm}>
                  Clear
                </Button>
              </div>
            </Form>
            {message && <p className="mt-2 text-muted">{message}</p>}
          </Card.Body>
        </Card>
      </Col>
      <Col md={8}>
        <Card>
          <Card.Body>
            <Card.Title>Existing {rowLabel}</Card.Title>
            <Table striped bordered responsive>
              <thead>
                <tr>
                  {fields.map((field) => (
                    <th key={field.name}>{field.label}</th>
                  ))}
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item._id}>
                    {fields.map((field) => (
                      <td key={`${item._id}-${field.name}`}>{item[field.name]}</td>
                    ))}
                    <td>
                      <Button size="sm" className="me-2" onClick={() => handleEdit(item)}>
                        Edit
                      </Button>
                      <Button size="sm" variant="danger" onClick={() => handleDelete(item._id)}>
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
};

export default ManagementPage;
