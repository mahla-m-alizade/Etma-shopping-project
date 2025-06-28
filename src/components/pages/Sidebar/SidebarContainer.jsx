'use client';

import SidebarMobile from './SidebarMobile';
import SidebarDesktop from './SidebarDesktop';
import { useState } from 'react';

export default function SidebarContainer({
  sidebarOpen,
  setSidebarOpen,
  pathname,
  navigation,
  teams
}) {
  return (
    <>
      <SidebarMobile
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        pathname={pathname}
        navigation={navigation}
        teams={teams}
      />
      <SidebarDesktop
        pathname={pathname}
        navigation={navigation}
        teams={teams}
      />
    </>
  );
}
