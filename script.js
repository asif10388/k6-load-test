import http from 'k6/http';
import { sleep } from 'k6';
import { expect } from "https://jslib.k6.io/k6-testing/0.5.0/index.js";

// Simple smoke test configuration
// export const options = {
//   vus: 10,
//   duration: "30s",
// };

// Average load test configuration
// const options = {
//   stages: [
//     { duration: "30s", target: 10 }, // Ramp-up to 10 users
//     { duration: "1m", target: 10 },  // Hold for 1 minute
//     { duration: "30s", target: 0 },  // Ramp-down
//   ],
// };

//Stress test configuration
const options = {
  stages: [
    { duration: "10m", target: 200 }, // traffic ramp-up from 1 to a higher 200 users over 10 minutes.
    { duration: "30m", target: 200 }, // stay at higher 200 users for 30 minutes
    { duration: "5m", target: 0 }, // ramp-down to 0 users
  ],
};



// Spike test configuration
// export const options = {
//   stages: [
//     { duration: "2m", target: 2000 }, // fast ramp-up to a high point
//     // No plateau
//     { duration: "1m", target: 0 }, // quick ramp-down to 0 users
//   ],
// };

export default function() {
  let res = http.get("https://genai.blockstak.ai");
  expect.soft(res.status).toBe(200);
  sleep(1);
}
