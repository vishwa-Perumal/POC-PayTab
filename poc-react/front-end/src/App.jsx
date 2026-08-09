import React, { useState } from 'react';
import { LoginForm } from './component/LoginForm.jsx';
import { CustomerDashboard } from './component/CustomerDashboard.jsx';
import { SuperAdminDashboard } from './component/SuperAdminDashboard.jsx';

function App() {
  const [authData, setAuthData] = useState(null);

  const handleLogout = () => {
    setAuthData(null);
  };

  if (!authData) {
    return <LoginForm onLoginSuccess={setAuthData} />;
  }

  return (
    <div>
      {authData.role === 'SUPER_ADMIN' ? (
        <SuperAdminDashboard authData={authData} onLogout={handleLogout} />
      ) : (
        <CustomerDashboard authData={authData} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;