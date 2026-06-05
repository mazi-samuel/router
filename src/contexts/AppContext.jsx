import { createContext, useContext, useReducer } from 'react';

const AppContext = createContext(null);

const initialState = {
  isAuthenticated: false,
  currentRole: 'requester', // 'requester' | 'worker' | 'admin'
  user: {
    name: 'Tunde Adebayo',
    firstName: 'Tunde',
    lastName: 'Adebayo',
    phone: '+234 0812 345 6789',
    email: 'tunde.a@gmail.com',
    avatar: null,
    rating: 4.9,
    tasksCompleted: 42,
    memberSince: 'Jan 2022',
    location: 'Lekki Phase 1, Lagos',
  },
  onboardingStep: 1,
  notifications: 3,
  wallet: {
    balance: 12000,
    escrow: 3500,
    currency: '₦',
  },
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_ROLE':
      return { ...state, currentRole: action.payload };
    case 'SET_AUTH':
      return { ...state, isAuthenticated: action.payload };
    case 'SET_ONBOARDING_STEP':
      return { ...state, onboardingStep: action.payload };
    case 'UPDATE_USER':
      return { ...state, user: { ...state.user, ...action.payload } };
    case 'SET_NOTIFICATIONS':
      return { ...state, notifications: action.payload };
    case 'UPDATE_WALLET':
      return { ...state, wallet: { ...state.wallet, ...action.payload } };
    case 'LOGIN':
      return { ...state, isAuthenticated: true };
    case 'LOGOUT':
      return { ...state, isAuthenticated: false };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
