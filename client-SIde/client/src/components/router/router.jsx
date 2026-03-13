import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import Layout from '../layout/Layout.jsx';
import Home from '../home/Home.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <h1>Page Not Found</h1>,
    children: [
      { path: '/', element: <Home /> },
    ],
  },
]);

export default router;