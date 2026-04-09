import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import NearbyHospitals from "./components/NearbyHospitals";
import BookingForm from "./components/BookingForm";
import MarketPlace from "./components/MarketPlace";
import AuthModal from "./components/AuthModal";
import Footer from "./components/Footer";
import "./index.css";

export default function App() {
  const [authModal, setAuthModal] = useState(false);
  const [authTab, setAuthTab] = useState("login");
  const [user, setUser] = useState(null);
  const [activeSection, setActiveSection] = useState("home");

  const openAuth = (tab = "login") => {
    setAuthTab(tab);
    setAuthModal(true);
  };

  return (
    <div className="app">
      <Navbar
        user={user}
        setUser={setUser}
        openAuth={openAuth}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />
      {activeSection === "home" && (
        <>
          <Hero openAuth={openAuth} setActiveSection={setActiveSection} />
          <Services setActiveSection={setActiveSection} />
        </>
      )}
      {activeSection === "hospitals" && <NearbyHospitals />}
      {activeSection === "booking" && <BookingForm user={user} openAuth={openAuth} />}
      {activeSection === "marketplace" && <MarketPlace user={user} openAuth={openAuth} />}
      <Footer setActiveSection={setActiveSection} />
      {authModal && (
        <AuthModal
          tab={authTab}
          setTab={setAuthTab}
          onClose={() => setAuthModal(false)}
          setUser={setUser}
        />
      )}
    </div>
  );
}
