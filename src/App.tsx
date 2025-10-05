import { BrowserRouter, Routes, Route } from "react-router";
import MainPage from "@/pages/mainPage/mainPage";
import { Toaster } from "./components/ui/sonner";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path=":x" element={<MainPage />} />
        <Route path="*" element={<MainPage />} />
      </Routes>
      <Toaster richColors position="top-center" />
    </BrowserRouter>
  );
}

export default App;
// filepath: /root/extrasApp/frontapp/src/App.tsx