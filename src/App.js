import { Routes, Route } from "react-router-dom";
import "./App.css";
import "./pages.css";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ComponentsPage from "./pages/ComponentsPage";
import EventsPage from "./pages/EventsPage";
import FormsPage from "./pages/FormsPage";
import RoutingPage from "./pages/RoutingPage";
import MemoPage from "./pages/MemoPage";
import RegistrationPage from "./pages/RegistrationPage";

function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/components" element={<ComponentsPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/forms" element={<FormsPage />} />
          <Route path="/routing/*" element={<RoutingPage />} />
          <Route path="/memo" element={<MemoPage />} />
          <Route path="/registration" element={<RegistrationPage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;