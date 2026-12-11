
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import Servers from "./pages/Servers";
import AddServer from "./pages/AddServer";
import EditServer from "./pages/EditServer";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <MainLayout>
              <Dashboard />
            </MainLayout>
          }
        />

        <Route
          path="/servers"
          element={
            <MainLayout>
              <Servers />
            </MainLayout>
          }
        />

        <Route
          path="/servers/add"
          element={
            <MainLayout>
              <AddServer />
            </MainLayout>
          }
        />

        <Route
          path="/servers/edit/:id"
          element={
            <MainLayout>
              <EditServer />
            </MainLayout>
          }
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
