"use client";
import StickyFooter from "./Footer/StickyFooter";
import { Navigation } from "./Navigation";

type LayoutProps = {
  children: React.ReactNode;
};

// NOTE: LocomotiveScroll has been fully disabled for stability.
// The site now uses native browser scrolling everywhere.
export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex flex-col z-10">
      <Navigation />
      <main className="flex-1">{children}</main>
      <StickyFooter />
    </div>
  );
}
