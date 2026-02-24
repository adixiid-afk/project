import ManagementPage from '../components/ManagementPage';

const RoomPage = () => (
  <ManagementPage
    title="Room Management"
    endpoint="/rooms"
    rowLabel="Rooms"
    fields={[
      { name: 'roomNumber', label: 'Room Number', type: 'text' },
      { name: 'floor', label: 'Floor', type: 'select', options: [7, 8], cast: Number },
      { name: 'type', label: 'Room Type', type: 'select', options: ['Classroom', 'Lab'] },
      { name: 'capacity', label: 'Capacity', type: 'number', cast: Number }
    ]}
  />
);

export default RoomPage;
