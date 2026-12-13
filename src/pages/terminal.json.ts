import { getSiteData } from '../lib/terminal/site-data';

// The terminal's data, fetched when it opens. Published posts only, on every build.
export const GET = async () => Response.json(await getSiteData());
