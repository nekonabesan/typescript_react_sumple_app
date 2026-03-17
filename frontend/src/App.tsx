import DashboardPage from "./pages/DashboardPage";
import GdpPerCapitaPage from "./pages/GdpPerCapitaPage";

export default function App() {
  if (window.location.pathname === "/gdp-per-capita") {
    return <GdpPerCapitaPage />;
  }

  return <DashboardPage />;
}