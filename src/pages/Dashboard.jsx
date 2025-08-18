import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import FarmerDashboard from '../components/FarmerDashboard';
import ConsumerDashboard from '../components/ConsumerDashboard';

const Dashboard = () => {
  const {  isLoading } = useAuth();
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (!isLoading) {
      setLoading(false);
    }
  }, [isLoading]);

  if (loading) {
    console.log(user)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

      console.log("test",user)

  // if (!user) {
  //   return <Navigate to="/login" replace />;
  // }

  return (
    
    <div className="min-h-screen bg-gray-50">
      
{user?.role === 'farmer' ? <FarmerDashboard user={user} /> : <ConsumerDashboard user={user} />}
    </div>
  );
};

export default Dashboard;
// import React, { useState, useEffect } from 'react';
// import { useAuth } from '../contexts/AuthContext';
// import { Navigate } from 'react-router-dom';
// import FarmerDashboard from '../components/FarmerDashboard';
// import ConsumerDashboard from '../components/ConsumerDashboard';

// const Dashboard = () => {
//   const { user, isLoading } = useAuth();
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (!isLoading) {
//       setLoading(false);
//     }
//   }, [isLoading]);

//   // Show loading spinner while checking authentication
//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
//       </div>
//     );
//   }

//   // Redirect to login if user is not authenticated
//   // if (!user) {
//   //   return <Navigate to="/login" replace />;
//   // }

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <h1 className="text-3xl font-bold text-gray-900">
//         Welcome back, {user?.name || user?.email?.split('@')[0] || 'Friend'}!
//       </h1>

//       {user?.role === 'farmer' ? <FarmerDashboard /> : <ConsumerDashboard />}
//     </div>
//   );
// };

// export default Dashboard;
