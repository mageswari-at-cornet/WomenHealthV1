import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { PatientProfile } from './pages/PatientProfile';
import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/patient/P001" replace />} />
        <Route path="patient/:id" element={<PatientProfile />} />
      </Route>
    </Routes>
  );
}

export default App;