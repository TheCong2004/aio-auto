import React from "react";

export function Alert({ children }: { children: React.ReactNode }) {
  return <div role="alert" style={{ padding: '1rem', background: '#fff3cd', border: '1px solid #ffeeba', borderRadius: '4px', color: '#856404' }}>{children}</div>;
}

export function AlertDescription({ children }: { children: React.ReactNode }) {
  return <div style={{ marginTop: '0.5rem' }}>{children}</div>;
}
