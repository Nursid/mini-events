import type { ReactNode } from 'react';

// Mock body component to fix build errors
interface BodyProps {
  children?: ReactNode;
  content?: any;
  components?: {
    pre?: (props: { code: any; language: any }) => ReactNode;
  };
}

export const Body = ({ children, content, components }: BodyProps) => {
  return <div>{children || content}</div>;
};
