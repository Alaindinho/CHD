import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';
import ConfigRoute from './ConfigRoute';
import CartProvider from './Component/CartProvider';

// Fix universel pour normaliser le zoom (125%, 150%, etc.)
// const applyZoomFix = () => {
//   const zoom = window.devicePixelRatio;
//   document.documentElement.style.setProperty("--system-zoom", zoom);
// };

// applyZoomFix();
// window.addEventListener("resize", applyZoomFix);


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // <React.StrictMode>
    <BrowserRouter>
      <CartProvider>
        <ConfigRoute />
      </CartProvider>
    </BrowserRouter>
  // {/* </React.StrictMode> */}
);

// If you want to start measuring performance in your Home, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
