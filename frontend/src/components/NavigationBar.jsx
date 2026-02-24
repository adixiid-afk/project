import { Nav, Navbar, Container } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';

const links = [
  ['/', 'Dashboard'],
  ['/rooms', 'Rooms'],
  ['/classes', 'Classes'],
  ['/subjects', 'Subjects'],
  ['/generate', 'Generate'],
  ['/timetable', 'Timetable'],
  ['/public', 'Public View']
];

const NavigationBar = () => (
  <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
    <Container>
      <Navbar.Brand>BCA Timetable</Navbar.Brand>
      <Navbar.Toggle />
      <Navbar.Collapse>
        <Nav className="me-auto">
          {links.map(([to, label]) => (
            <Nav.Link as={NavLink} key={to} to={to}>
              {label}
            </Nav.Link>
          ))}
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar>
);

export default NavigationBar;
