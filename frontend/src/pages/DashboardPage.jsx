import { Card, Col, Row } from 'react-bootstrap';

const DashboardPage = () => (
  <div>
    <h2>Admin Dashboard</h2>
    <Row className="g-3 mt-1">
      <Col md={4}>
        <Card body>Manage Rooms (Floors 7 & 8)</Card>
      </Col>
      <Col md={4}>
        <Card body>Manage Classes & Subjects</Card>
      </Col>
      <Col md={4}>
        <Card body>Generate and Review Timetable</Card>
      </Col>
    </Row>
  </div>
);

export default DashboardPage;
