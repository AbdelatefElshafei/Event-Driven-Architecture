import { randomUUID } from 'node:crypto';

export const createEvent = (type, payload) => {
  return {
    id: randomUUID(),
    timestamp: new Date().toISOString(),
    version: 1,
    type,
    payload
  }};