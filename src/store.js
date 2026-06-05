import { configureStore, createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { stopsAPI, routesAPI, faresAPI, walletAPI, rewardsAPI, authAPI } from './api/client';

// ============================================
// ASYNC THUNKS — Backend API Integration
// ============================================

// Stops
export const fetchNearbyStops = createAsyncThunk('transit/fetchNearbyStops', async ({ lat, lng, radius }) => {
  const res = await stopsAPI.nearby(lat, lng, radius);
  return res.data;
});

export const searchStops = createAsyncThunk('transit/searchStops', async (query) => {
  const res = await stopsAPI.search(query);
  return res.data;
});

// Routes
export const planRoute = createAsyncThunk('transit/planRoute', async ({ from, to }) => {
  const res = await routesAPI.plan(from, to);
  return res.data;
});

// Fares
export const submitFareReport = createAsyncThunk('fare/submitReport', async (reportData) => {
  const res = await faresAPI.report(reportData);
  return res.data;
});

export const fetchFareTrends = createAsyncThunk('fare/fetchTrends', async () => {
  const res = await faresAPI.getTrends();
  return res.data;
});

// Wallet
export const fetchWalletBalance = createAsyncThunk('wallet/fetchBalance', async () => {
  const res = await walletAPI.getBalance();
  return res.data;
});

export const fetchTripHistory = createAsyncThunk('wallet/fetchHistory', async (params) => {
  const res = await walletAPI.getHistory(params);
  return res.data;
});

// Auth
export const loginUser = createAsyncThunk('auth/login', async ({ email, password }, { rejectWithValue }) => {
  try {
    const res = await authAPI.login(email, password);
    localStorage.setItem('transit_token', res.data.token);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Login failed');
  }
});

export const registerUser = createAsyncThunk('auth/register', async (data, { rejectWithValue }) => {
  try {
    const res = await authAPI.register(data);
    localStorage.setItem('transit_token', res.data.token);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Registration failed');
  }
});

// Rewards
export const fetchRewardsProfile = createAsyncThunk('rewards/fetchProfile', async () => {
  const res = await rewardsAPI.getProfile();
  return res.data;
});


// ============================================
// AUTH SLICE
// ============================================
const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: {
      id: 'LCM-4201',
      name: 'Kunle Adeyemi',
      email: 'kunle@example.com',
      avatar: null,
      tier: 'Bronze',
      commuterId: '#4,201',
    },
    isAuthenticated: true,
    userRole: 'commuter', // 'commuter', 'admin'
    token: localStorage.getItem('transit_token') || null,
    loginLoading: false,
    loginError: null,
    registerLoading: false,
    registerError: null,
  },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    setUserRole: (state, action) => {
      state.userRole = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.token = null;
      state.userRole = null;
      localStorage.removeItem('transit_token');
    },
    setToken: (state, action) => {
      state.token = action.payload;
      localStorage.setItem('transit_token', action.payload);
    },
    updateProfile: (state, action) => {
      state.user = { ...state.user, ...action.payload };
    },
    clearAuthErrors: (state) => {
      state.loginError = null;
      state.registerError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => { state.loginLoading = true; state.loginError = null; })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loginLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loginLoading = false;
        state.loginError = action.payload || 'Login failed';
      })
      .addCase(registerUser.pending, (state) => { state.registerLoading = true; state.registerError = null; })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.registerLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.registerLoading = false;
        state.registerError = action.payload || 'Registration failed';
      });
  },
});

// ============================================
// TRANSIT SLICE — Routes, Places, Trips
// ============================================
const transitSlice = createSlice({
  name: 'transit',
  initialState: {
    savedPlaces: [
      { id: 1, name: 'Home', address: 'Maryland Estate, Ikeja', icon: 'home', color: '#3B82F6' },
      { id: 2, name: 'Work', address: 'Civic Centre, Victoria Island', icon: 'briefcase', color: '#F5B731' },
      { id: 3, name: 'Yaba Market', address: 'Tejuosho Phase 1', icon: 'shopping-bag', color: '#10B981' },
    ],
    recentSearches: [
      { id: 1, from: 'Oshodi Interchange', to: 'Lekki Phase 1', timeAgo: '2 hours ago' },
      { id: 2, from: 'Surulere', to: 'CMS Ferry Terminal', timeAgo: 'Yesterday' },
    ],
    tripHistory: [
      { id: 1, date: 'Today, 08:15 AM', from: 'Yaba', to: 'CMS', mode: 'BRT', fare: 450, efficiency: 'good', dateLabel: 'Oct 24, 2023' },
      { id: 2, date: 'Yesterday, 18:30 PM', from: 'Victoria Island', to: 'Ikeja', mode: 'Danfo', fare: 1200, efficiency: 'bad', dateLabel: 'Oct 23, 2023' },
      { id: 3, date: 'Oct 22, 07:45 AM', from: 'Ikorodu', to: 'CMS', mode: 'Ferry', fare: 1500, efficiency: 'good', dateLabel: 'Oct 22, 2023' },
      { id: 4, date: 'Oct 21, 17:10 PM', from: 'CMS', to: 'Surulere', mode: 'Keke', fare: 300, efficiency: 'good', dateLabel: 'Oct 21, 2023' },
    ],
    popularRoutes: [
      { id: 1, name: 'Home to Work', from: 'Maryland', to: 'VI', traffic: 'Normal', est: '45 mins', fare: 400, surgeAmount: 0 },
      { id: 2, name: 'Work to Market', from: 'VI', to: 'Balogun', traffic: 'Surge', est: '1h 15m', fare: 800, surgeAmount: 200 },
    ],
    currentLocation: 'Victoria Island',
    alerts: [
      { id: 1, type: 'maintenance', title: 'BRT Lane Maintenance', message: 'Expect delays on the Ikorodu Road corridor due to scheduled maintenance. Plan for an extra 15 minutes.', severity: 'info' },
      { id: 2, type: 'traffic', title: 'Heavy Traffic', message: 'Third Mainland Bridge inbound. Expect +25m delays.', severity: 'warning', timeAgo: '10 mins ago' },
      { id: 3, type: 'fare', title: 'Fare Change', message: 'BRT Line 1 off-peak discount ending in 1 hour.', severity: 'info', timeAgo: '45 mins ago' },
    ],
    transportModes: ['All Modes', 'BRT', 'Rail', 'Ferry', 'Danfo', 'Keke'],
    selectedMode: 'All Modes',
  },
  reducers: {
    addSavedPlace: (state, action) => { state.savedPlaces.push(action.payload); },
    removeSavedPlace: (state, action) => { state.savedPlaces = state.savedPlaces.filter(p => p.id !== action.payload); },
    addRecentSearch: (state, action) => { state.recentSearches.unshift(action.payload); if (state.recentSearches.length > 10) state.recentSearches.pop(); },
    setSelectedMode: (state, action) => { state.selectedMode = action.payload; },
    setCurrentLocation: (state, action) => { state.currentLocation = action.payload; },
    dismissAlert: (state, action) => { state.alerts = state.alerts.filter(a => a.id !== action.payload); },
  },
});

// ============================================
// WALLET SLICE — Balance, Budget, Spending
// ============================================
const walletSlice = createSlice({
  name: 'wallet',
  initialState: {
    balance: 12450,
    totalSpent: 18450,
    monthlyBudget: 45000,
    dailyBudget: 2000,
    dailySpend: 1450,
    weeklySavings: 4250,
    budgetBreakdown: {
      brt: 45,
      danfo: 30,
      ferry: 25,
    },
    weeklySpending: [
      { day: 'Mon', amount: 1200 },
      { day: 'Tue', amount: 800 },
      { day: 'Wed', amount: 1500 },
      { day: 'Thu', amount: 950 },
      { day: 'Fri', amount: 1800 },
      { day: 'Sat', amount: 600 },
      { day: 'Sun', amount: 400 },
    ],
    budgetAlerts: true,
    budgetAlertThreshold: 80,
  },
  reducers: {
    setBalance: (state, action) => { state.balance = action.payload; },
    setMonthlyBudget: (state, action) => { state.monthlyBudget = action.payload; },
    setDailyBudget: (state, action) => { state.dailyBudget = action.payload; },
    toggleBudgetAlerts: (state) => { state.budgetAlerts = !state.budgetAlerts; },
    setBudgetAlertThreshold: (state, action) => { state.budgetAlertThreshold = action.payload; },
  },
});

// ============================================
// REWARDS SLICE — Points, Tier, Achievements
// ============================================
const rewardsSlice = createSlice({
  name: 'rewards',
  initialState: {
    points: 12450,
    tier: 'Bronze',
    nextTier: 'Silver',
    nextTierPoints: 15000,
    totalEarned: 18200,
    totalRedeemed: 5750,
    achievements: [
      { id: 1, name: 'Off-Peak Pro', description: 'Traveled before 6:30 AM', points: 200, icon: '🚌' },
      { id: 2, name: 'Budget Master', description: 'Spent under ₦5k this week', points: 500, icon: '💰' },
      { id: 3, name: 'BRT Regular', description: '10 rides on blue line', points: 350, icon: '🎫' },
    ],
    marketplace: [
      { id: 1, name: '₦1,000 BRT Credit', description: 'Valid for all blue BRT routes across Lagos State.', points: 5000, image: 'brt', category: 'transport' },
      { id: 2, name: '10% off Chowdeck', description: 'Save on your next meal delivery. Limited time offer.', points: 2000, image: 'food', category: 'lifestyle' },
      { id: 3, name: 'Priority Ferry Boarding', description: 'Skip the queue at CMS and Ikorodu Jetties.', points: 8000, image: 'ferry', category: 'transport' },
      { id: 4, name: 'VIP Lounge Access', description: 'One day access to Transit Hub VIP lounges.', points: 15000, image: 'vip', category: 'lifestyle' },
    ],
    redemptionHistory: [
      { id: 1, name: '₦500 BRT Credit', redeemedAt: 'Oct 20, 2023', status: 'Active', code: 'BRT-LT-7829', pointsUsed: 2500 },
      { id: 2, name: 'Chowdeck 10% Off', redeemedAt: 'Oct 15, 2023', status: 'Claimed', code: 'CHW-LT-4521', pointsUsed: 2000 },
      { id: 3, name: 'Priority Boarding', redeemedAt: 'Sep 28, 2023', status: 'Expired', code: 'FRY-LT-1193', pointsUsed: 8000 },
    ],
    leaderboard: [
      { rank: 1, name: 'Amina Bello', title: 'Consistent Commuter', points: 5200, avatar: null },
      { rank: 2, name: 'Chidi Okoro', title: 'BRT Specialist', points: 4850, avatar: null },
      { rank: 3, name: 'Efe Johnson', title: 'Rail Veteran', points: 4120, avatar: null },
      { rank: 4, name: 'Tunde Bakare', title: '', points: 3980, avatar: null },
      { rank: 5, name: 'Seyi Olumide', title: 'Friend', points: 3750, avatar: null },
      { rank: 6, name: 'Ngozi Iweala', title: '', points: 3620, avatar: null },
    ],
    topCommuters: [
      { rank: 1, name: 'Tunde_Lekki', tier: 'Gold', points: 45200, change: '+2.5%' },
      { rank: 2, name: 'Amaka_Surulere', tier: 'Gold', points: 42850, change: 'STEADY' },
      { rank: 3, name: 'Chidi_Mainland', tier: 'Silver', points: 39120, change: '+1.2%' },
    ],
    userRank: 4201,
    dailyChallenge: {
      title: 'Take the Lagos Ferry today and earn 2x points!',
      timeRemaining: '14:22:05',
      active: true,
    },
    streak: 12,
  },
  reducers: {
    addPoints: (state, action) => { state.points += action.payload; state.totalEarned += action.payload; },
    redeemReward: (state, action) => {
      const reward = state.marketplace.find(r => r.id === action.payload);
      if (reward && state.points >= reward.points) {
        state.points -= reward.points;
        state.totalRedeemed += reward.points;
        state.redemptionHistory.unshift({
          id: Date.now(),
          name: reward.name,
          redeemedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          status: 'Active',
          code: `RWD-LT-${Math.floor(Math.random() * 9000) + 1000}`,
          pointsUsed: reward.points,
        });
      }
    },
    setTier: (state, action) => { state.tier = action.payload; },
  },
});

// ============================================
// FARE SLICE — Reports, Crowdsourcing
// ============================================
const fareSlice = createSlice({
  name: 'fare',
  initialState: {
    totalReports: 128,
    pointsEarned: 2450,
    systemAccuracy: 98.2,
    recentVerifications: [
      { id: 1, time: 'TODAY, 08:45 AM', from: 'Ikeja', to: 'CMS', mode: 'BRT Blue', duration: '45 mins', suggestedFare: 650, status: 'verified' },
      { id: 2, time: 'YESTERDAY, 05:20 PM', from: 'Lekki Phase 1', to: 'Ajah', mode: 'Danfo', duration: '1.2 hrs', suggestedFare: '400 - 600', status: 'flagged' },
    ],
    recentlyAdjusted: [
      { id: 1, route: 'Oshodi - Mushin', range: '₦150 - ₦250', timeAgo: '2m ago', trend: 'up' },
      { id: 2, route: 'Maryland - Ikeja', range: '₦200 flat', timeAgo: '15m ago', trend: 'stable' },
    ],
    contributorsLeaderboard: [
      { rank: 1, name: 'Amaka Udoka', reports: 6145, badge: 'LEGENDARY STATUS', impactScore: 9.7, avatar: null },
      { rank: 2, name: 'Chidi Oke', reports: 4820, badge: 'Accuracy Hero', impactScore: 8.9, avatar: null },
      { rank: 3, name: 'Babatunde J.', reports: 3912, badge: 'Fast Reporter', impactScore: 8.2, avatar: null },
    ],
    monthlyRankings: [
      { rank: 4, name: 'Ifunanya K.', title: 'Verified Reporter', reports: 2410, accuracy: 98, points: 12050 },
      { rank: 5, name: 'Uncle Segun', title: 'Consistent Contributor', reports: 1890, accuracy: 94, points: 9450 },
      { rank: 6, name: 'Deji Tech', title: 'Data Specialist', reports: 1540, accuracy: 96, points: 7700 },
    ],
    communityGoal: { target: 50000, current: 38290, label: 'Transit Transparency badge', liveReporting: 212 },
  },
  reducers: {
    addReport: (state, action) => {
      state.totalReports += 1;
      state.recentVerifications.unshift(action.payload);
    },
    setSystemAccuracy: (state, action) => { state.systemAccuracy = action.payload; },
  },
});

// ============================================
// UI SLICE — Layout, Modals, Loading
// ============================================
const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    sidebarOpen: true,
    sidebarCollapsed: false,
    activeView: 'dashboard', // dashboard, live-map, fleet-status, wallet, fare-feedback, rewards, leaderboard, analytics, settings, admin
    notification: null,
    loading: false,
    mobileMenuOpen: false,
    modalOpen: null, // null | 'redeem-confirm' | 'redeem-success' | 'unlock-pro'
    modalData: null,
    isMobile: typeof window !== 'undefined' ? window.innerWidth < 1024 : false,
  },
  reducers: {
    toggleSidebar: (state) => { state.sidebarOpen = !state.sidebarOpen; },
    collapseSidebar: (state) => { state.sidebarCollapsed = !state.sidebarCollapsed; },
    setActiveView: (state, action) => { state.activeView = action.payload; },
    setNotification: (state, action) => { state.notification = action.payload; },
    clearNotification: (state) => { state.notification = null; },
    setLoading: (state, action) => { state.loading = action.payload; },
    toggleMobileMenu: (state) => { state.mobileMenuOpen = !state.mobileMenuOpen; },
    closeMobileMenu: (state) => { state.mobileMenuOpen = false; },
    openModal: (state, action) => { state.modalOpen = action.payload.type; state.modalData = action.payload.data || null; },
    closeModal: (state) => { state.modalOpen = null; state.modalData = null; },
    setIsMobile: (state, action) => { state.isMobile = action.payload; },
  },
});

// ============================================
// ADMIN SLICE — Fleet, Routes, Stats
// ============================================
const adminSlice = createSlice({
  name: 'admin',
  initialState: {
    totalRoutes: 142,
    activeBuses: 892,
    dailyCommuters: 48500,
    monitoringSectors: 24,
    fareUpdates: [
      { id: 1, route: 'Oshodi - CMS', newFare: 650, status: 'Approved', when: 'Today' },
      { id: 2, route: 'Ikeja - Yaba', newFare: 400, status: 'Approved', when: 'Yesterday' },
      { id: 3, route: 'Victoria Island', newFare: null, status: 'Reviewing', when: '2d ago' },
    ],
    trafficNodes: [
      { name: 'Ikorodu Rd', status: 'Heavy Congestion' },
      { name: 'Third Mainland', status: 'Flowing' },
    ],
    systemIntegrity: { status: 'All bus terminals reporting stable connection and valid fare encryption.', healthy: true },
    peakFlow: '08:30 AM',
  },
  reducers: {
    updateFareStatus: (state, action) => {
      const fare = state.fareUpdates.find(f => f.id === action.payload.id);
      if (fare) fare.status = action.payload.status;
    },
    setDailyCommuters: (state, action) => { state.dailyCommuters = action.payload; },
  },
});

// ============================================
// STORE
// ============================================
export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    transit: transitSlice.reducer,
    wallet: walletSlice.reducer,
    rewards: rewardsSlice.reducer,
    fare: fareSlice.reducer,
    ui: uiSlice.reducer,
    admin: adminSlice.reducer,
  },
});

// Export actions
export const authActions = authSlice.actions;
export const transitActions = transitSlice.actions;
export const walletActions = walletSlice.actions;
export const rewardsActions = rewardsSlice.actions;
export const fareActions = fareSlice.actions;
export const uiActions = uiSlice.actions;
export const adminActions = adminSlice.actions;
