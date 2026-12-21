export type ThemeId = 'rainbow' | 't' | 'l';

export type Rgb = readonly [number, number, number];

export type ThemeConfig = {
	id: ThemeId;
	/** 5 top-to-bottom RGB flag stops (0..255), or null for the default cosine rainbow. */
	stops: readonly [Rgb, Rgb, Rgb, Rgb, Rgb] | null;
	sparks: readonly Rgb[];
	starRgb: readonly string[];
	twinkles: readonly string[];
	sticker: string;
};

const THEMES: Record<ThemeId, ThemeConfig> = {
	rainbow: {
		id: 'rainbow',
		stops: [
			[91, 164, 231],
			[151, 209, 243],
			[246, 186, 208],
			[155, 198, 134],
			[74, 132, 180]
		],
		sparks: [
			[99, 170, 231],
			[246, 170, 195],
			[142, 190, 126],
			[220, 240, 255]
		],
		starRgb: ['220 240 255', '99 170 231', '246 170 195', '142 190 126'],
		twinkles: ['#63aae7', '#f6aac3', '#8ebe7e', '#dcf0ff', '#63aae7', '#f6aac3'],
		sticker: '#f6aac3'
	},
	t: {
		id: 't',
		stops: [
			[91, 206, 250],
			[245, 169, 184],
			[255, 255, 255],
			[245, 169, 184],
			[91, 206, 250]
		],
		sparks: [
			[91, 206, 250],
			[245, 169, 184],
			[255, 255, 255]
		],
		starRgb: ['255 255 255', '91 206 250', '245 169 184', '91 206 250'],
		twinkles: ['#5bcefa', '#f5a9b8', '#ffffff', '#5bcefa', '#f5a9b8', '#ffffff'],
		sticker: '#5bcefa'
	},
	l: {
		id: 'l',
		stops: [
			[213, 45, 0],
			[255, 154, 86],
			[255, 255, 255],
			[209, 98, 164],
			[163, 2, 98]
		],
		sparks: [
			[213, 45, 0],
			[255, 154, 86],
			[255, 255, 255],
			[209, 98, 164],
			[163, 2, 98]
		],
		starRgb: ['255 255 255', '255 154 86', '209 98 164', '213 45 0'],
		twinkles: ['#ff9a56', '#d162a4', '#ffffff', '#ef7627', '#b55690', '#ff9a56'],
		sticker: '#ff9a56'
	}
};

export function parseTheme(value: string | null | undefined): ThemeId {
	const v = value?.trim().toLowerCase();
	if (v === 't' || v === 'trans') return 't';
	if (v === 'l' || v === 'lesbian') return 'l';
	return 'rainbow';
}

export function getTheme(value: string | null | undefined): ThemeConfig {
	return THEMES[parseTheme(value)];
}
