import type { ReactNode } from 'react';

// Mock code-block component to fix build errors
interface CodeBlockProps {
  children?: ReactNode;
  content?: any;
  theme?: string;
  snippets?: Array<{ code: any; language: any }>;
  components?: {
    pre?: (props: { code: any; language: any }) => ReactNode;
  };
}

export const CodeBlock = ({ children, content, theme, snippets, components }: CodeBlockProps) => {
  return <pre className="bg-gray-100 p-4 rounded">{children || content}</pre>;
};
