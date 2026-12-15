// Import StrictMode from React.
// It helps detect potential problems during development.
import { StrictMode } from 'react'

// Import createRoot to connect React to the HTML page.
import { createRoot } from 'react-dom/client'

// Import the global CSS styles.
import './index.css'

// Import the CSS styles for the pages.
import './styles/pages.css'

// Import the main App component.
import App from './App.jsx'

// Find the HTML element with the id "root".
// Create a React root inside it.
// Render the App component inside StrictMode.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)