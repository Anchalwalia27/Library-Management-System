import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ReturnBook from "./pages/transactions/ReturnBook";
import Books from "./pages/book/Books";
import IssueBook from "./pages/transactions/IssueBook";
import Members from "./pages/members/Members";
import AdminRoute from "./routes/AdminRoute";
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {

  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/login"
          element={<Login />}
        />
<Route
  path="/books"
  element={
    <AdminRoute>
      <Books />
    </AdminRoute>
  }
/>

<Route
  path="/members"
  element={
    <ProtectedRoute>
      <Members />
    </ProtectedRoute>
  }
/>

<Route
  path="/issue-book"
  element={
    <ProtectedRoute>
      <IssueBook />
    </ProtectedRoute>
  }
  
/>
<Route
  path="/return-book"
  element={
    <ProtectedRoute>
      <ReturnBook />
    </ProtectedRoute>
  }
/>
        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/"
          element={
            <ProtectedRoute>

              <Dashboard />

            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;