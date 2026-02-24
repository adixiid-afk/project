import ManagementPage from '../components/ManagementPage';

const ClassPage = () => (
  <ManagementPage
    title="Class Management"
    endpoint="/classes"
    rowLabel="Classes"
    fields={[
      { name: 'className', label: 'Class Name', type: 'text' },
      { name: 'strength', label: 'Strength', type: 'number', cast: Number }
    ]}
  />
);

export default ClassPage;
