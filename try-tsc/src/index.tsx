// src/index.tsx
import React from 'react';

interface Props {
  name: string;
}

export const App: React.FC<Props> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};