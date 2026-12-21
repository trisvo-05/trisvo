import { getWeather } from '$lib/weather';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ fetch }) => ({ weather: await getWeather(fetch) });
