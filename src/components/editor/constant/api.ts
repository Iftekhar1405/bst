export const STATUS = {
  NOT_STARTED: "NOT_STARTED",
  FETCHING: "FETCHING",
  SUCCESS: "SUCCESS",
  FAILED: "FAILED",
  INVALID: "INVALID",
} as const;
export type STATUS = (typeof STATUS)[keyof typeof STATUS];
