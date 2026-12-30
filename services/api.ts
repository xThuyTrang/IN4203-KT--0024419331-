import { HOMESTAYS } from '../data/homestays';
import type { Homestay } from '../types';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Fake API: answers after one second
export async function fetchHomestays(): Promise<Homestay[]> {
  await wait(1000);
  return HOMESTAYS;
}
