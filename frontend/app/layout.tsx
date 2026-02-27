'use client';

import React, { ReactNode } from 'react';
import '../styles/globals.css';

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>SecureCrowd - Stadium Emergency Communication System</title>
        <meta
          name="description"
          content="Smart Stadium Emergency Communication System"
        />
      </head>
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
