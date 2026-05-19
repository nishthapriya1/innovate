import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Events from "./pages/Events";
import Tasks from "./pages/Tasks";
import Resources from "./pages/Resources";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />
        <Route

    path="/dashboard"  element={
<ProtectedRoute>
 <Dashboard />
 </ProtectedRoute>
    } />
        <Route

    path="/events"

    element={

        <ProtectedRoute>

            <Events />

        </ProtectedRoute>

    }

        />
        <Route

    path="/tasks"

    element={

        <ProtectedRoute>

            <Tasks />

        </ProtectedRoute>

    }

        />
        <Route

    path="/resources"

    element={

        <ProtectedRoute>

            <Resources />

        </ProtectedRoute>

    }

/>

      </Routes>

    </BrowserRouter>

  );

}

export default App;