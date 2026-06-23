import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Trace initialize
console.log("[Ecosystem Engine] System Node loaded. Visual tree execution pipelines initialized.");

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
