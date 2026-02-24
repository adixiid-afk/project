import ManagementPage from '../components/ManagementPage';

const SubjectPage = () => (
  <ManagementPage
    title="Subject Management"
    endpoint="/subjects"
    rowLabel="Subjects"
    fields={[
      { name: 'subjectName', label: 'Subject Name', type: 'text' },
      { name: 'type', label: 'Subject Type', type: 'select', options: ['Theory', 'Lab'] },
      { name: 'hoursPerWeek', label: 'Hours Per Week', type: 'number', cast: Number }
    ]}
  />
);

export default SubjectPage;
