'use client';

import React from 'react';
import { LanguageProvider } from '../i18n';
import { GameApp } from './GameApp';

export const WeddingClientApp: React.FC = () => {
  return (
    <LanguageProvider>
      <GameApp />
    </LanguageProvider>
  );
};
