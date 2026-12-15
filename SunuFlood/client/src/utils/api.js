
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// Get the saved token from localStorage
export function getToken() {
  return localStorage.getItem("token");
}

// Get the saved user from localStorage
export function getCurrentUser() {
  const user = localStorage.getItem("user");
  if (user) {
    return JSON.parse(user);
  }
  return null;
}

// Save token and user after login/register
export function saveAuth(token, user) {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
}

// Remove token and user on logout
export function clearAuth() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

// Main function to call the backend API
export async function apiRequest(path, method = "GET", body) {
  const token = getToken();

  // Prepare the request options
  const options = {
    method: method,
    headers: {
      "Content-Type": "application/json",
    },
  };

  // Add the token if the user is logged in
  if (token) {
    options.headers.Authorization = "Bearer " + token;
  }

  // Add the body for POST/PATCH/DELETE requests
  if (body) {
    options.body = JSON.stringify(body);
  }

  // Send the request
  let response;
  try {
    response = await fetch(API_URL + path, options);
  } catch (error) {
    throw new Error("Cannot connect to the server. Please make sure the backend is running.");
  }

  // Read the response safely (some errors may not return JSON)
  let data = {};
  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    data = await response.json();
  } else {
    const text = await response.text();
    data = { message: text };
  }

  // Checks if the request was not successful.
  if (!response.ok) {
    
    if (response.status === 401) {
      clearAuth();
    }
    throw new Error(data.message || "Something went wrong.");
  }

  return data;
}

export { API_URL };
