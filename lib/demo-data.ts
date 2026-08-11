import { AccessContext, Operation, ScenarioRequest, User } from "./types";

export const DEMO_USERS: User[] = [
  {
    id: "u-sai",
    username: "customer",
    password: "demo123",
    name: "Sai",
    role: "customer",
    accountId: "ZT-BANK-001",
    registeredDevice: "Registered Mobile (Sai-Pixel-7)",
    trustedLocation: "Visakhapatnam, India",
  },
  {
    id: "u-maya",
    username: "analyst",
    password: "demo123",
    name: "Maya Chen",
    role: "analyst",
  },
  {
    id: "u-arjun",
    username: "admin",
    password: "demo123",
    name: "Arjun Kapoor",
    role: "admin",
  },
];

export const OTHER_CUSTOMERS = ["Ananya Rao", "Rahul Mehta", "Priya Nair"];

export const ACCOUNT_SUMMARY = {
  balance: 184250,
  recentTransactions: [
    { date: "2026-08-10", description: "Grocery - Reliance Fresh", amount: -1450 },
    { date: "2026-08-09", description: "Salary Credit", amount: 62000 },
    { date: "2026-08-07", description: "Electricity Bill", amount: -2100 },
    { date: "2026-08-05", description: "Transfer to Rahul Mehta", amount: -5000 },
  ],
};

const baseContext = (overrides: Partial<AccessContext>): AccessContext => ({
  device: "registered",
  devicePosture: "compliant",
  location: "trusted",
  locationName: "Visakhapatnam, India",
  time: "normal_hours",
  behavior: "normal",
  suspiciousSession: false,
  impossibleTravel: false,
  ...overrides,
});

export const DEMO_SCENARIOS: ScenarioRequest[] = [
  {
    name: "Normal Transaction",
    context: baseContext({}),
    operation: { type: "Fund Transfer", amount: 2000, recipient: "Ananya Rao", sensitivity: "HIGH" },
  },
  {
    name: "High-Value Transaction",
    context: baseContext({}),
    operation: { type: "High-Value Transfer", amount: 85000, recipient: "Rahul Mehta", sensitivity: "CRITICAL" },
  },
  {
    name: "Unknown Device",
    context: baseContext({ device: "unknown", devicePosture: "unknown", location: "known" }),
    operation: { type: "Fund Transfer", amount: 20000, recipient: "Priya Nair", sensitivity: "HIGH" },
  },
  {
    name: "New Country",
    context: baseContext({ location: "new_country", locationName: "London, UK" }),
    operation: { type: "Fund Transfer", amount: 30000, recipient: "Rahul Mehta", sensitivity: "HIGH" },
  },
  {
    name: "Impossible Travel",
    context: baseContext({
      location: "new_country",
      locationName: "London, UK",
      impossibleTravel: true,
      time: "unusual_time",
    }),
    operation: { type: "High-Value Transfer", amount: 40000, recipient: "Unknown Beneficiary", sensitivity: "CRITICAL" },
  },
  {
    name: "Abnormal Behavior",
    context: baseContext({ behavior: "abnormal", suspiciousSession: true }),
    operation: { type: "Add Beneficiary", amount: 0, recipient: "New Beneficiary", sensitivity: "HIGH" },
  },
  {
    name: "Combined High-Risk Attack",
    context: baseContext({
      device: "unknown",
      devicePosture: "non_compliant",
      location: "new_country",
      locationName: "Lagos, Nigeria",
      time: "unusual_time",
      behavior: "abnormal",
      suspiciousSession: true,
      impossibleTravel: true,
    }),
    operation: { type: "High-Value Transfer", amount: 95000, recipient: "Unknown Beneficiary", sensitivity: "CRITICAL" },
  },
];

export const OPERATION_SENSITIVITY: Record<string, string> = {
  "Account Overview": "LOW",
  "Transaction History": "LOW",
  "Profile": "MEDIUM",
  "Add Beneficiary": "HIGH",
  "Fund Transfer": "HIGH",
  "High-Value Transfer": "CRITICAL",
  "Security Settings": "HIGH",
  "Change Registered Device": "HIGH",
  "Change Contact Information": "MEDIUM",
};

export const IMPOSSIBLE_TRAVEL_DEMO = {
  previousLocation: "Visakhapatnam, India",
  previousTime: "10:00 AM",
  currentLocation: "London, UK",
  currentTime: "10:25 AM",
  distanceKm: 8050,
  minutesElapsed: 25,
};

export const emptyOperation: Operation = {
  type: "Fund Transfer",
  amount: 0,
  recipient: "",
  sensitivity: "HIGH",
};
