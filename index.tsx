
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Integration Probe
console.log("%c Office Lens Cloud Active ", "background: #2563eb; color: #fff; font-weight: bold; border-radius: 4px; padding: 2px 6px;");
console.log("Targeting Cluster: rahul.nmvjzku.mongodb.net");
