// Students and staff who signed in, per month (0 = January)
export const activeUsersData = [
  { month: 0, value: 1180 },
  { month: 1, value: 1265 },
  { month: 2, value: 1120 },
  { month: 3, value: 1490 },
  { month: 4, value: 1385 },
  { month: 5, value: 1560 },
  { month: 6, value: 1240 },
  { month: 7, value: 1105 },
  { month: 8, value: 1720 },
  { month: 9, value: 1810 },
  { month: 10, value: 1895 },
  { month: 11, value: 1960 },
];

// All accounts: 2,350 students plus staff
export const totalUsersData = [
  { week: 1, count: 2496 },
  { week: 2, count: 2531 },
  { week: 3, count: 2574 },
  { week: 4, count: 2612 },
];

export const growth = (from, to) => (to - from) / from;
