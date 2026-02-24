import { useState } from 'react';
import { Button, Card } from 'react-bootstrap';
import api from '../services/api';

const GeneratePage = () => {
  const [message, setMessage] = useState('');

  const generate = async () => {
    try {
      const { data } = await api.post('/generate');
      setMessage(`${data.message}. Entries created: ${data.generatedCount}`);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Generation failed');
    }
  };

  const clearAll = async () => {
    await api.delete('/timetable');
    setMessage('All timetable entries deleted.');
  };

  return (
    <Card>
      <Card.Body>
        <Card.Title>Automatic Timetable Generation</Card.Title>
        <p>Generate weekly timetable (Mon-Sat, 5 fixed slots/day) using room capacity and subject constraints.</p>
        <Button onClick={generate} className="me-2">
          Generate Timetable Automatically
        </Button>
        <Button variant="danger" onClick={clearAll}>
          Delete All Timetable Entries
        </Button>
        {message && <p className="mt-3">{message}</p>}
      </Card.Body>
    </Card>
  );
};

export default GeneratePage;
