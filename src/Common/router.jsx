import React from 'react'

import Navbar from "../components/Navbar"
import Body from "../components/Body"
import { createBrowserRouter } from 'react-router-dom';

export const router = createBrowserRouter([
    {
      path: "/",
      element: <Navbar />,
      children: [
        {
          index:true,
          element: <Body />,
        },
      ],
    },
  ]);