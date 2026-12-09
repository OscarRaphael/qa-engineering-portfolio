import http from 'k6/http';
import { check } from 'k6';
const base = __ENV.BASE_URL || 'http://localhost:3000';
if (!/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(base)) throw new Error('Use an isolated local environment');
const profiles = { smoke: {vus:1,duration:'10s'}, load:{vus:10,duration:'30s'}, stress:{stages:[{duration:'15s',target:20},{duration:'15s',target:40},{duration:'15s',target:0}]} };
export const options = {...profiles[__ENV.SCENARIO || 'smoke'], thresholds:{http_req_failed:['rate<0.01'],http_req_duration:['p(95)<500'],checks:['rate>0.99']}};
export default function () {
  const response = http.get(base + '/produtos');
  check(response, {'status 200': r => r.status === 200});
}
