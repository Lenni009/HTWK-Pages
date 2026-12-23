import { loadEnv } from 'vite';

const env = loadEnv(process.env.NODE_ENV || 'development', process.cwd(), 'VITE_');
export const dashboardUrl = `https://${env.VITE_DASHBOARD_URL}`;
export const landingpageUrl = `https://${env.VITE_LANDING_PAGE_URL}`;
