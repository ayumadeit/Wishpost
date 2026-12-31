import React from 'react';
import { Navigate, useSearchParams } from 'react-router-dom';

export const Preview: React.FC = () => {
  const [searchParams] = useSearchParams();
  const data = searchParams.get('data');

  if (data) {
    return <Navigate to={`/letter?data=${encodeURIComponent(data)}`} replace />;
  }

  return <Navigate to="/create" replace />;
};
