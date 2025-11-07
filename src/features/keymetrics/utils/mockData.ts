// src/features/keymetrics/utils/mockData.ts
// Import Layout type from react-grid-layout
import { Layout } from "react-grid-layout";

// MockData interface remains the same
export interface MockData {
  vulnerabilities: {
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
  scans: {
    completed: number;
    running: number;
    failed: number;
    scheduled: number;
  };
  assets: { IP: number; Domain: number; CIDR: number };
  ports: {
    port: number;
    status: "open" | "filtered" | "closed";
    service: string;
  }[];
  trends: { vulns: number[]; assets: number[]; score: number[] };
  changes: { type: string; text: string; time: string }[];
  workers: {
    name: string;
    status: "active" | "inactive";
    cpu: number;
    memory: number;
  }[];
}

// --- Create dynamic dates for recent changes ---
// Using a fixed "now" for consistent mock data
const now = new Date("2025-10-30T20:02:00Z");
const twoMinutesAgo = new Date(now.getTime() - 2 * 60 * 1000).toISOString();
const oneHourAgo = new Date(now.getTime() - 1 * 60 * 60 * 1000).toISOString();
const threeHoursAgo = new Date(
  now.getTime() - 3 * 60 * 60 * 1000
).toISOString();
const fiveHoursAgo = new Date(now.getTime() - 5 * 60 * 60 * 1000).toISOString();
const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();

// Mock data remains the same
export const mockData: MockData = {
  vulnerabilities: { critical: 12, high: 45, medium: 120, low: 350 },
  scans: { completed: 89, running: 5, failed: 2, scheduled: 15 },
  assets: { IP: 1500, Domain: 350, CIDR: 50 },
  ports: [
    { port: 80, status: "open", service: "HTTP" },
    { port: 443, status: "open", service: "HTTPS" },
    { port: 22, status: "filtered", service: "SSH" },
    { port: 21, status: "closed", service: "FTP" },
    { port: 3306, status: "open", service: "MySQL" },
    { port: 5432, status: "closed", service: "PostgreSQL" },
    { port: 25, status: "filtered", service: "SMTP" },
    { port: 8080, status: "open", service: "HTTP-Proxy" },
    { port: 3389, status: "open", service: "RDP" },
    { port: 5900, status: "filtered", service: "VNC" },
    { port: 445, status: "closed", service: "SMB" },
    { port: 139, status: "closed", service: "NetBIOS" },
  ],
  trends: {
    vulns: [12, 19, 3, 5, 2, 3, 9],
    assets: [5, 6, 4, 8, 3, 7, 5],
    score: [75, 76, 74, 78, 79, 79, 82],
  },
  changes: [
    {
      type: "critical",
      text: "Log4j vulnerability found on server 10.1.1.5.",
      time: twoMinutesAgo,
    },
    {
      type: "new-asset",
      text: 'New domain "new-feature.company.com" discovered.',
      time: oneHourAgo,
    },
    {
      type: "scan",
      text: "Weekly external assets scan completed successfully.",
      time: threeHoursAgo,
    },
    {
      type: "new-asset",
      text: "New IP address 203.0.113.10 identified.",
      time: fiveHoursAgo,
    },
    {
      type: "critical",
      text: "RDP port (3389) is open on financial server!",
      time: yesterday,
    },
  ],
  workers: [
    { name: "Worker-Alpha", status: "active", cpu: 75, memory: 60 },
    { name: "Worker-Beta", status: "active", cpu: 50, memory: 85 },
    { name: "Worker-Gamma", status: "inactive", cpu: 0, memory: 0 },
    { name: "Worker-Delta", status: "active", cpu: 90, memory: 88 },
  ],
};

/** Default grid layout using Layout type directly */
export const defaultLayout: Layout[] = [
  // Ensure 'i' matches widget IDs and structure follows react-grid-layout's Layout interface
  { i: "security-score", x: 0, y: 0, w: 7, h: 9, minW: 4, minH: 8 },
  { i: "vulnerabilities-chart", x: 7, y: 0, w: 5, h: 9, minW: 3, minH: 8 },
  { i: "port-heatmap", x: 0, y: 9, w: 4, h: 10, minW: 3, minH: 10 },
  { i: "assets-chart", x: 4, y: 9, w: 8, h: 10, minW: 4, minH: 10 },
  { i: "new-vulnerabilities-trend", x: 0, y: 16, w: 6, h: 6, minW: 4, minH: 4 },
  { i: "new-assets-trend", x: 6, y: 16, w: 6, h: 6, minW: 4, minH: 4 },
  { i: "recent-changes", x: 0, y: 22, w: 12, h: 5, minW: 6, minH: 4 },
  { i: "worker-status", x: 0, y: 27, w: 12, h: 5, minW: 6, minH: 5 },
];

/** Default widget visibility remains the same */
export const defaultWidgets: Record<string, boolean> = {
  "security-score": true,
  "vulnerabilities-chart": true,
  "port-heatmap": true,
  "assets-chart": true,
  "new-vulnerabilities-trend": true,
  "new-assets-trend": true,
  "recent-changes": true,
  "worker-status": true,
};
