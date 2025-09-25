import React from 'react';
import { Container } from './Container';

interface HeaderProps {
  title?: string;
}

export const Header: React.FC<HeaderProps> = ({ title = 'Todo App' }) => {
  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <Container>
        <div className="py-6 sm:py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                {title}
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Stay organized and productive
              </p>
            </div>

            {/* Future: Settings button can go here */}
            <div className="flex items-center gap-4">
              {/* Placeholder for future features */}
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
};