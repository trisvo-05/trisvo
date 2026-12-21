export type WeatherIcon =
	| 'sun'
	| 'moon'
	| 'partly'
	| 'cloud'
	| 'fog'
	| 'drizzle'
	| 'rain'
	| 'snow'
	| 'storm';

const URL =
	'https://api.open-meteo.com/v1/forecast?latitude=10.8231&longitude=106.6297&current=temperature_2m,weather_code,is_day';

const SKIES: [number, string, WeatherIcon][] = [
	[95, 'stormy', 'storm'],
	[85, 'snowy', 'snow'],
	[80, 'showery', 'rain'],
	[71, 'snowy', 'snow'],
	[61, 'rainy', 'rain'],
	[51, 'drizzly', 'drizzle'],
	[45, 'foggy', 'fog'],
	[3, 'cloudy', 'cloud'],
	[2, 'partly cloudy', 'partly'],
	[0, 'clear', 'sun']
];

export type Weather = { sky: string; icon: WeatherIcon; temp: number };

export async function getWeather(fetch: typeof globalThis.fetch): Promise<Weather | null> {
	try {
		const { current: c } = await fetch(URL, { signal: AbortSignal.timeout(1000) }).then((r) =>
			r.json()
		);
		const [, sky, icon] = SKIES.find(([code]) => c.weather_code >= code) ?? SKIES.at(-1)!;
		const night = !c.is_day && (icon === 'sun' || icon === 'partly');
		return { sky, icon: night ? 'moon' : icon, temp: Math.round(c.temperature_2m) };
	} catch {
		return null;
	}
}
