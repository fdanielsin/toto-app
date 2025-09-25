import React from 'react';
import { Header } from './Header';
import { Container } from './Container';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
}

export const Layout: React.FC<LayoutProps> = ({ children, title }) => {
  return (
    <div className="min-h-screen bg-background">
      <Header title={title} />

      <main className="py-8">
        <Container>
          {children}
        </Container>
      </main>
    </div>
  );
};