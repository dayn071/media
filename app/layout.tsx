'use client'

import type { Metadata } from "next";
import "./globals.css";
import { Provider } from "react-redux";
import { store } from "./redux/store";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Provider store={store}>{children}</Provider>
      </body>
    </html>
  );
}
