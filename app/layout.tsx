import React from "react";
export const metadata = { title: "CAD Studio 3D - Elizabeth Wanarua", description: "3D CAD Viewer, Measurements, Solar2D, Panda3D" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body style={{ margin: 0 }}>{children}</body></html>);
}