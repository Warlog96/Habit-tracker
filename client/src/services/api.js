const API_BASE = '/api';

/**
 * Core API service with fetch wrapper
 * Handles authentication headers, error responses, and JSON parsing
 */

function getHeaders() {
  const token = localStorage.getItem('zenith_token');
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return headers;
}

async function handleResponse(res) {
  const data = await res.json();
  if (!res.ok) {
    const error = new Error(data.error || 'Something went wrong');
    error.status = res.status;
    error.details = data.details;
    throw error;
  }
  return data;
}

// ─── Auth API ────────────────────────────────────────────
export const authAPI = {
  signup: (email, password, displayName) =>
    fetch(`${API_BASE}/auth/signup`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ email, password, displayName })
    }).then(handleResponse),

  login: (email, password) =>
    fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ email, password })
    }).then(handleResponse),

  getProfile: () =>
    fetch(`${API_BASE}/auth/me`, {
      headers: getHeaders()
    }).then(handleResponse)
};

// ─── Habits API ──────────────────────────────────────────
export const habitsAPI = {
  getAll: () =>
    fetch(`${API_BASE}/habits`, {
      headers: getHeaders()
    }).then(handleResponse),

  create: (habitName, icon, color) =>
    fetch(`${API_BASE}/habits`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ habitName, icon, color })
    }).then(handleResponse),

  update: (id, habitName, icon, color) =>
    fetch(`${API_BASE}/habits/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ habitName, icon, color })
    }).then(handleResponse),

  delete: (id) =>
    fetch(`${API_BASE}/habits/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    }).then(handleResponse)
};

// ─── Daily Logs API ──────────────────────────────────────
export const logsAPI = {
  submitCheckIn: (habitCompletions, moodRating) =>
    fetch(`${API_BASE}/logs/checkin`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ habitCompletions, moodRating })
    }).then(handleResponse),

  toggleHabit: (habitId) =>
    fetch(`${API_BASE}/logs/toggle/${habitId}`, {
      method: 'POST',
      headers: getHeaders()
    }).then(handleResponse),

  getTodayLogs: () =>
    fetch(`${API_BASE}/logs/today`, {
      headers: getHeaders()
    }).then(handleResponse),

  getHeatmap: () =>
    fetch(`${API_BASE}/logs/heatmap`, {
      headers: getHeaders()
    }).then(handleResponse),

  getMoods: (days = 30) =>
    fetch(`${API_BASE}/logs/moods?days=${days}`, {
      headers: getHeaders()
    }).then(handleResponse),

  getDashboard: () =>
    fetch(`${API_BASE}/logs/dashboard`, {
      headers: getHeaders()
    }).then(handleResponse)
};
