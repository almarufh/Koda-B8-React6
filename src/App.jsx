import { RouterProvider, createBrowserRouter } from 'react-router';
import Home from './pages/Home'
import Show from './pages/Show'


const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/article/:slug',
    element: <Show />,
  },
])

function App() {
  return (
    <RouterProvider router={router} />
  );
}

export default App;