<script lang="ts">
	import '../app.css';
	import '$lib/styles/transitions.css';
	import '@fontsource-variable/google-sans-flex/rond.css';
	import '@fontsource-variable/doto';
	import sansFont from '@fontsource-variable/google-sans-flex/files/google-sans-flex-latin-rond-normal.woff2?url';
	import dotoFont from '@fontsource-variable/doto/files/doto-latin-wght-normal.woff2?url';
	import FairyLights from '$lib/components/fairy-lights.svelte';
	import { getTheme, type Rgb } from '$lib/theme';
	import { initLanyard } from '$lib/stores/lanyard.svelte';
	import { initLabs } from '$lib/stores/labs.svelte';

	initLanyard();
	initLabs();

	let { children } = $props();

	const hex = (c: Rgb) => '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
	const lightColors = getTheme('rainbow').stops!.slice(0, 4).map(hex);

	const site = 'https://trisvo.dev';
	const description = '22 year old software developer from Ho Chi Minh City, Vietnam';
	const avatar = `${site}/images/trisvo-avatar.svg`;
	const link = (label: string, url: string) => ({ type: 2, style: 5, label, url });

	const embed = {
		component: {
			type: 17,
			accent_color: 0x363434,
			components: [
				{
					type: 9,
					components: [{ type: 10, content: `## **[TrisVo](${site})**\n${description}` }],
					accessory: { type: 11, media: { url: avatar } }
				},
				{ type: 14, spacing: 1 },
				{
					type: 1,
					components: [
						link('GitHub', 'https://github.com/trisvo-05'),
						link('Discord', 'https://discord.com/users/454280564447379468'),
						link('Email', 'mailto:shirosagi05@gmail.com')
					]
				}
			]
		}
	};
</script>

<svelte:head>
	<title>TrisVo</title>
	<link rel="canonical" href={site} />
	<link rel="icon" type="image/svg+xml" href="/images/trisvo-avatar.svg" />
	<link rel="preload" as="font" type="font/woff2" href={sansFont} crossorigin="anonymous" />
	<link rel="preload" as="font" type="font/woff2" href={dotoFont} crossorigin="anonymous" />
	<link rel="preload" as="image" href="/images/hero-artwork-dithered.webp" fetchpriority="high" />
	<meta name="description" content={description} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={site} />
	<meta property="og:title" content="TrisVo" />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={avatar} />
	<meta property="og:image:type" content="image/svg+xml" />
	<meta name="theme-color" content="#363434" />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html `<script id="discord:component-embed" type="application/json">${JSON.stringify(embed)}</script>`}
	<meta property="og:image:alt" content="TrisVo website preview" />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content="TrisVo" />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={avatar} />
</svelte:head>

<svg
	width="0"
	height="0"
	style="position:absolute;width:0;height:0;pointer-events:none"
	aria-hidden="true"
>
	<filter id="reel-b3" x="0%" width="100%" y="-20%" height="140%">
		<feGaussianBlur stdDeviation="0 3" />
	</filter>
	<filter id="reel-b2" x="0%" width="100%" y="-20%" height="140%">
		<feGaussianBlur stdDeviation="0 1.4" />
	</filter>
	<filter id="reel-b1" x="0%" width="100%" y="-20%" height="140%">
		<feGaussianBlur stdDeviation="0 0.55" />
	</filter>
</svg>

{@render children?.()}

<FairyLights preset="candy-cane" colors={lightColors} anchor="main h1" wallLight={1.3} />
