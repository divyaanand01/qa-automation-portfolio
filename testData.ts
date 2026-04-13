/**
 * Test data and utility helpers for the automation suite.
 * Centralizes test credentials, product names, and helper functions.
 */

export const TEST_USERS = {
  standard: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  locked: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },
  problem: {
    username: 'problem_user',
    password: 'secret_sauce',
  },
  performance: {
    username: 'performance_glitch_user',
    password: 'secret_sauce',
  },
} as const;

export const PRODUCTS = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
  boltTShirt: 'Sauce Labs Bolt T-Shirt',
  fleeceJacket: 'Sauce Labs Fleece Jacket',
  onesie: 'Sauce Labs Onesie',
  redTShirt: 'Test.allTheThings() T-Shirt (Red)',
} as const;

export const ERROR_MESSAGES = {
  lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
  invalidCredentials: 'Epic sadface: Username and password do not match any user in this service',
  missingUsername: 'Epic sadface: Username is required',
  missingPassword: 'Epic sadface: Password is required',
} as const;

/**
 * Returns a sorted copy of an array of strings (A-Z)
 */
export function sortAlphaAsc(arr: string[]): string[] {
  return [...arr].sort((a, b) => a.localeCompare(b));
}

/**
 * Returns a sorted copy of an array of strings (Z-A)
 */
export function sortAlphaDesc(arr: string[]): string[] {
  return [...arr].sort((a, b) => b.localeCompare(a));
}

/**
 * Returns a sorted copy of an array of numbers (low to high)
 */
export function sortNumericAsc(arr: number[]): number[] {
  return [...arr].sort((a, b) => a - b);
}

/**
 * Returns a sorted copy of an array of numbers (high to low)
 */
export function sortNumericDesc(arr: number[]): number[] {
  return [...arr].sort((a, b) => b - a);
}
