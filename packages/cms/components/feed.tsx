import type { ReactNode } from 'react';

// Mock feed component to fix build errors
interface FeedProps {
  children: (data: any[]) => Promise<ReactNode>;
  queries: any[];
}

export const Feed = ({ children }: FeedProps) => {
  return null; // Return null to render nothing
};
