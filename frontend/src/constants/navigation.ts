export interface NavigationItem {
  label: string;
  path: string;
}

export const NAVIGATION: NavigationItem[] = [
  { label: "Home", path: "/" },
  { label: "Events", path: "/events" },
  { label: "Hosts", path: "/hosts" },
  { label: "About", path: "/about" },
];
