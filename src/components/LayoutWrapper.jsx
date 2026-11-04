"use client";
import { usePathname } from 'next/navigation';
import Navbar from "./Navbar";
import Footer from "./Footer";
import ChatWidget from "./ChatWidget";
import PageBreadcrumbs from "./PageBreadcrumbs";
import VideoModal from "./VideoModal";
import FloatingDock from "./FloatingDock";
import RaycastCommandPalette from "./RaycastCommandPalette";
import GlobalGSAPTransition from "./GlobalGSAPTransition";
import SmoothScrollProvider from "./SmoothScrollProvider";
import SignalMotion from "./SignalMotion";
import { ThemeProvider } from "@/context/ThemeContext";

export default function LayoutWrapper({ children, settings }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  if (isAdmin) {
    return <main>{children}</main>;
  }

  return (
    <ThemeProvider>
      <SmoothScrollProvider>
        <PageBreadcrumbs />
        <div className="sg-site" style={{ position: 'relative', minHeight: '100vh', width: '100%', overflowX: 'clip' }}>
          <GlobalGSAPTransition />
          <SignalMotion />
          <Navbar menu={settings?.headerMenu} />
          <main style={{ position: 'relative', zIndex: 1 }}>{children}</main>
          <Footer menu={settings?.footerMenu} />
          <RaycastCommandPalette />
          <FloatingDock />
          <ChatWidget />
          <VideoModal />
        </div>
      </SmoothScrollProvider>
    </ThemeProvider>
  );
}
