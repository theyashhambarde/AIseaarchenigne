import React from 'react';
import { nexaLogo } from './logos/nexa-logo';

export const nexaLogoHeader = () => (
  <div className="flex items-center gap-2 my-1.5">
    <nexaLogo className="size-6.5" />
    <h2 className="text-xl font-normal font-be-vietnam-pro text-foreground dark:text-foreground">nexa</h2>
  </div>
);
