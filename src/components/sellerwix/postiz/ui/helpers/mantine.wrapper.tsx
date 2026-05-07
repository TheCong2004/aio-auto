'use client';

import { MantineProvider, createTheme } from '@mantine/core';
import React from 'react';

const theme = createTheme({
  /** Put your mantine theme override here */
});

export const MantineWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <MantineProvider theme={theme} defaultColorScheme="dark">
      {children}
    </MantineProvider>
  );
};
