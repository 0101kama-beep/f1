import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import Home from './pages/Home';
import Calendar from './pages/Calendar';
import RaceDetails from './pages/RaceDetails';
import Garage from './pages/Garage';
import Season from './pages/Season';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'calendar',
        element: <Calendar />,
      },
      {
        path: 'race/:id',
        element: <RaceDetails />,
      },
      {
        path: 'garage',
        element: <Garage />,
      },
      {
        path: 'season',
        element: <Season />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
