import './App.css';
import AddUser from './Adding/addUser.jsx';
import Edit from './updateUser/Update.jsx'
import User from './getUser/User.jsx';



import { createBrowserRouter, RouterProvider } from 'react-router-dom';


function App() {

  const route = createBrowserRouter([
    {
      path: "/",
      element: <User />
    },
    {
      path: "/add",
      element: <AddUser />
    },
    {
      path: "/edit/:id",
      element: <Edit />
    },
  ]);

  return (
    <div className="App">

      <RouterProvider router={route}></RouterProvider>
    </div>
  );
}

export default App;
