import { useState } from "react";
import { LoginScreen } from "./components/LoginScreen";
import { BusSelectionScreen, BusOption } from "./components/BusSelectionScreen";
import { HomeScreen } from "./components/HomeScreen";

type Screen = "login" | "bus-selection" | "home";

export default function App() {
  const [screen, setScreen] = useState<Screen>("login");
  const [selectedBus, setSelectedBus] = useState<BusOption | null>(null);

  if (screen === "login") {
    return (
      <LoginScreen
        onLoginSuccess={() => setScreen("bus-selection")}
      />
    );
  }

  if (screen === "bus-selection") {
    return (
      <BusSelectionScreen
        driverName="Budi Santoso"
        onConfirm={(bus) => {
          setSelectedBus(bus);
          setScreen("home");
        }}
      />
    );
  }

  return (
    <HomeScreen
      bus={selectedBus!}
      onBack={() => setScreen("bus-selection")}
      onLogout={() => {
        setSelectedBus(null);
        setScreen("login");
      }}
    />
  );
}
