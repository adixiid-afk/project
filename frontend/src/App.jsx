import { Container } from 'react-bootstrap';
import { Navigate, Route, Routes } from 'react-router-dom';
import NavigationBar from './components/NavigationBar';
import DashboardPage from './pages/DashboardPage';
import RoomPage from './pages/RoomPage';
import ClassPage from './pages/ClassPage';
import SubjectPage from './pages/SubjectPage';
import GeneratePage from './pages/GeneratePage';
import TimetablePage from './pages/TimetablePage';

const App = () => (
  <>
    <NavigationBar />
    <Container className="pb-4">
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/rooms" element={<RoomPage />} />
        <Route path="/classes" element={<ClassPage />} />
        <Route path="/subjects" element={<SubjectPage />} />
        <Route path="/generate" element={<GeneratePage />} />
        <Route path="/timetable" element={<TimetablePage />} />
        <Route path="/public" element={<TimetablePage publicMode />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Container>
  </>
);

export default App;
