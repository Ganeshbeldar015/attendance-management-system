import { BrowserRouter } from "react-router-dom";

import AppRoutes from "./routes/AppRoutes";
import { AuthProvider } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-gray-50">

          {/* Navbar */}
          <Navbar />

          <div className="flex flex-1">

            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <main className="flex-1 p-4 md:p-6">
              <AppRoutes />
            </main>

          </div>

          {/* Footer */}
          <Footer />

        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
