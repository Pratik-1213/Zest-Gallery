import React from 'react';
import ReactDOM from 'react-dom/client';
import GalleryPage from './App.jsx'; // <-- Change to GalleryPage
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GalleryPage /> {/* <-- Change to GalleryPage */}
  </React.StrictMode>
);