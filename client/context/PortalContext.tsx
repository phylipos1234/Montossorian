'use client'

import { createContext, useContext, ReactNode, useState } from 'react';

interface PortalContextType {
  user: any; // Replace 'any' with your user type
  settings: any; // Replace 'any' with your settings type
  selectedTab: string;
  sidebarCollapsed: boolean;
  setUser: (user: any) => void;
  setSettings: (settings: any) => void;
  setSelectedTab: (tab: string) => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  isLoading: boolean;
  isError: boolean;
  setIsError: (error: boolean) => void;
  setIsLoading: (loading: boolean) => void;
}

const PortalContext = createContext<PortalContextType | undefined>(undefined);

export function PortalProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState(null);
  const [settings, setSettings] = useState(null);
  const [selectedTab, setSelectedTab] = useState('home');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  return (
    <PortalContext.Provider
      value={{
        user,
        settings,
        selectedTab,
        sidebarCollapsed,
        setUser,
        setSettings,
        setSelectedTab,
        setSidebarCollapsed,
        isLoading,
        isError,
        setIsError,
        setIsLoading
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  const context = useContext(PortalContext);
  if (context === undefined) {
    throw new Error('usePortal must be used within a PortalProvider');
  }
  return context;
}