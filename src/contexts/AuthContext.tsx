import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'patient' | 'doctor' | 'clinic' | 'staff';
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role?: string) => Promise<boolean>;
  logout: () => void;
  register: (data: RegisterData) => Promise<boolean>;
}

interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: 'patient' | 'doctor';
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo users for testing
const demoUsers: User[] = [
  { id: '1', name: 'John Doe', email: 'patientdemo', role: 'patient' },
  { id: '2', name: 'Dr. Sarah Smith', email: 'doctordemo', role: 'doctor' },
  { id: '3', name: 'City Clinic', email: 'clinicdemo', role: 'clinic' },
  { id: '4', name: 'Admin Staff', email: 'staffadmin', role: 'staff' },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback(async (email: string, password: string, role?: string): Promise<boolean> => {
    // Demo login logic
    const foundUser = demoUsers.find(
      (u) => u.email === email && (role ? u.role === role : true)
    );
    
    if (foundUser && password === '123456') {
      setUser(foundUser);
      localStorage.setItem('doccure_user', JSON.stringify(foundUser));
      return true;
    }
    
    // For staff admin
    if (email === 'staffadmin' && password === '12345') {
      const staffUser = demoUsers.find(u => u.email === 'staffadmin');
      if (staffUser) {
        setUser(staffUser);
        localStorage.setItem('doccure_user', JSON.stringify(staffUser));
        return true;
      }
    }
    
    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('doccure_user');
  }, []);

  const register = useCallback(async (data: RegisterData): Promise<boolean> => {
    // Mock registration - always succeeds
    const newUser: User = {
      id: Date.now().toString(),
      name: `${data.firstName} ${data.lastName}`,
      email: data.email,
      role: data.role,
    };
    setUser(newUser);
    localStorage.setItem('doccure_user', JSON.stringify(newUser));
    return true;
  }, []);

  // Check for existing session on mount
  const checkSession = useCallback(() => {
    const savedUser = localStorage.getItem('doccure_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem('doccure_user');
      }
    }
  }, []);

  // Initialize session check
  useState(() => {
    checkSession();
  });

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        register,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// Protected Route wrapper component
export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Please login to access this page</p>
          <a href="/login" className="text-primary hover:underline">Go to Login</a>
        </div>
      </div>
    );
  }
  
  return <>{children}</>;
}
