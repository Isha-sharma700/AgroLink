// import React, { createContext, useContext, useState, useEffect } from 'react';
// import axios from 'axios';

// const AuthContext = createContext();

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };

// export const AuthProvider = ({ children }) => {
//   const [user, setUser ] = useState(null);
//   const [isLoading, setIsLoading] = useState(false);

//   useEffect(() => {
//     const storedUser  = localStorage.getItem('user');
//     if (storedUser ) {
//       try {
//         const parsedUser  = JSON.parse(storedUser);
//         setUser (parsedUser);
//       } catch (error) {
//         console.error('Failed to parse user from localStorage:', error);
//         setUser (null);
//       }
//     }

//      else {
//       setUser (null);
//     }
//     setIsLoading(false);
//   }, []);

//   const login = async (email, password) => {
//     setIsLoading(true);
//     try {
//       const response = await axios.post('http://localhost:5000/api/auth/login', { email, password });
//       if (response.status === 201) {
//         const userData = response.data;
//         setUser (userData);
//         localStorage.setItem('user', JSON.stringify(userData));
//         return true;
//       }
//     } catch (error) {
//       console.error('Login failed:', error);
//       return false;
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const register = async (userData) => {
//     setIsLoading(true);
//     try {
//       const response = await axios.post('http://localhost:5000/api/auth/register', userData);
//       if (response.status === 201) {
//         const newUser  = response.data.user;
//         setUser (newUser );
//         localStorage.setItem('user', JSON.stringify(newUser ));
//         return true;
//       }
//     } catch (error) {
//       console.error('Registration failed:', error);
//       return false;
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const logout = () => {
//     setUser (null);
//     localStorage.removeItem('user');
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, register, logout, isLoading, setIsLoading }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export default AuthProvider;
import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser && storedUser !== 'undefined') {
      try {
        const parsedUser = JSON.parse(storedUser);
        const normalizedUser = {
        id: parsedUser._id || parsedUser.id || "test-id", // fallback for testing
        name: parsedUser.name,
        email: parsedUser.email
      };
        setUser(normalizedUser);
      } catch (error) {
        console.error('Failed to parse user from localStorage:', err);
        localStorage.removeItem("user");
      }
    }

    else {
      setUser(null);
    }
    // setIsLoading(false);
  }, []);

  const login = async (email, password) => {
    setIsLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      if (response.status === 201) {
        // const userData = response.data;
        // setUser (userData);
        // localStorage.setItem('user', JSON.stringify(userData));
        const userData = response.data;
        const normalizedUser = {
          id: userData._id, // normalize _id to id
          name: userData.name,
          email: userData.email
        };
        setUser(normalizedUser);
        localStorage.setItem('user', JSON.stringify(normalizedUser));

        return true;
      }
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData) => {
    setIsLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/auth/register', userData);
      if (response.status === 201) {
        // const newUser  = response.data.user;
        // setUser (newUser );
        // localStorage.setItem('user', JSON.stringify(newUser ));
        const newUser = response.data.user;
        const normalizedUser = {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email
        };
        setUser(normalizedUser);
        localStorage.setItem('user', JSON.stringify(normalizedUser));

        return true;
      }
    } catch (error) {
      console.error('Registration failed:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading, setIsLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
