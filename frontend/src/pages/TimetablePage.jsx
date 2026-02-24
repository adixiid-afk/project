import { useEffect, useState } from 'react';
import { Badge, Card, Col, Form, Row, Table } from 'react-bootstrap';
import api from '../services/api';

const TimetablePage = ({ publicMode = false }) => {
  const [entries, setEntries] = useState([]);
  const [filters, setFilters] = useState({ className: '', roomNumber: '', day: '' });

  const fetchEntries = async () => {
    const cleanFilters = Object.fromEntries(Object.entries(filters).filter(([, v]) => v));
    const { data } = await api.get('/timetable', { params: cleanFilters });
    setEntries(data);
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  const applyFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <Card>
      <Card.Body>
        <Card.Title>{publicMode ? 'Public Timetable View' : 'View Timetable'}</Card.Title>
        <Row className="mb-3 g-2">
          <Col md={4}>
            <Form.Control
              placeholder="Filter by Class"
              value={filters.className}
              onChange={(e) => applyFilter('className', e.target.value)}
            />
          </Col>
          <Col md={4}>
            <Form.Control
              placeholder="Filter by Room"
              value={filters.roomNumber}
              onChange={(e) => applyFilter('roomNumber', e.target.value)}
            />
          </Col>
          <Col md={4}>
            <Form.Select value={filters.day} onChange={(e) => applyFilter('day', e.target.value)}>
              <option value="">Filter by Day</option>
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((day) => (
                <option key={day}>{day}</option>
              ))}
            </Form.Select>
          </Col>
        </Row>
        <button className="btn btn-primary mb-3" onClick={fetchEntries}>
          Apply Filters
        </button>
        <Table bordered responsive>
          <thead>
            <tr>
              <th>Class</th>
              <th>Subject</th>
              <th>Room</th>
              <th>Floor</th>
              <th>Day</th>
              <th>Time</th>
              <th>Type</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry) => (
              <tr key={entry._id}>
                <td>{entry.className}</td>
                <td>{entry.subject}</td>
                <td>{entry.roomNumber}</td>
                <td>{entry.floor}</td>
                <td>{entry.day}</td>
                <td>{entry.timeSlot}</td>
                <td>
                  <Badge bg={entry.subjectType === 'Lab' ? 'primary' : 'success'}>{entry.subjectType}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );
};

export default TimetablePage;
