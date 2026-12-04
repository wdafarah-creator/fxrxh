import { graphicProjects } from './graphic.js';
// Art Direction & Content.
//
// `src` is the master file each clip is encoded from (see
// scripts/encode-video.sh). Encoded output lands in public/video/work/.
//
// `label` is the provenance badge shown in the corner of each clip.
// Portrait clips are derived from w/h and shown contained on black so the
// vertical composition survives; landscape clips fill the screen.

// Clips that came out of a camera. Everything else was made.
const CAMERA = new Set([
	'beach-event',
	'high-grade-club',
	'inkdentidad',
	'fjaka',
	'seawolf',
	'london',
	'afternoon-tunes',
	'noviciado',
]);

export const LABELS = {
	ai: 'AI-generated',
	shot: 'Shot on Sony A7 III',
	motion: 'Motion design',
	aiMotion: 'AI-generated \u00b7 Motion design',
	code: 'Creative coding \u00b7 Visual art',
};

const WORK = '/Users/farah/Work/video-editing';
const DESKTOP = '/Users/farah/Desktop/Farah';
// The folder name really does end in a space.
const CODE_ART = `${DESKTOP}/designs/notadesignpage/visual code generated art `;

export const artDirection = [
	{ slug: 'beach-event', sound: true, title: 'Beach Event', label: LABELS.shot, w: 3840, h: 2160, dur: '0:24',
	  src: `${DESKTOP}/portfolio website/LAASOVIDEO.mov` },
	{ slug: 'high-grade-club', sound: true, title: 'High Grade Club', label: 'High Grade Club · Shot on Sony A7 III', w: 3840, h: 2160, dur: '0:25',
	  src: `${DESKTOP}/HIGHGRADESITE/option1.mp4` },
	{ slug: 'inkdentidad', sound: true, title: 'Inkdentidad', label: 'Inkdentidad collaboration · Shot on Sony A7 III', w: 3840, h: 2160, dur: '0:13',
	  src: `${DESKTOP}/SIDEWORK/tattooartist work.mp4` },
	{ slug: 'fjaka', sound: true, title: 'Fjaka', label: 'Fjaka event · Shot on Sony A7 III', w: 3840, h: 2160, dur: '0:14',
	  src: `${DESKTOP}/SIDEWORK/FJAKAXNOVI/video/final-edits/finale.mp4` },
	{ slug: 'seawolf', sound: true, title: 'Seawolf × High Grade Club', label: 'Seawolf × High Grade Club collaboration · Shot on Sony A7 III', w: 3840, h: 2160, dur: '0:20',
	  src: `${DESKTOP}/SIDEWORK/highgradexseawold/SHORT VIDS/finalseawolfedit.mp4` },
	{ slug: 'london', sound: true, title: 'London Through My Lens', label: 'Shot on Sony A7 III', w: 2160, h: 3840, dur: '0:17',
	  src: `${DESKTOP}/LNDN/LNDNN/LNDNN.mov` },
	{ slug: 'afternoon-tunes', sound: true, title: 'Afternoon Tunes', label: 'Personal project', w: 3840, h: 2160, dur: '0:25',
	  src: `${DESKTOP}/portfolio website/shorthvideo.mov` },
	{ slug: 'noviciado', sound: true, title: 'Noviciado Coffeeshop', label: LABELS.shot, w: 2160, h: 3840, dur: '0:07',
	  src: `${DESKTOP}/noviciado/finalreels/1106(2).mov` },

	{ slug: 'poster-animation-tribe', sound: true, title: 'Tribe', label: LABELS.motion, w: 1210, h: 1712, dur: '0:12',
	  src: `${WORK}/poster animation - tribe.mp4` },
	{ slug: 'visual-design-goosebumps', title: 'Goosebumps Anniversary', label: LABELS.motion, w: 2152, h: 3852, dur: '0:05',
	  src: `${WORK}/visual design - goosebumps.mp4` },
	{ slug: 'organix-lotions-motion-design', title: 'Organix Lab', label: LABELS.aiMotion, w: 784, h: 1168, dur: '0:05',
	  src: `${WORK}/organix lotions - motion design.mp4` },
	{ slug: 'visual-illusion-kaleidoscope', sound: true, title: 'Kaleidoscopic Line Series', label: LABELS.motion, w: 1920, h: 1080, dur: '0:14',
	  src: `${WORK}/visual illusion kaleidoscope.mp4` },
	{ slug: 'perspective-is-everything', title: 'Perspective Is Everything', label: LABELS.motion, w: 1080, h: 1140, dur: '0:05',
	  // A "Made with BRIK" plate sat burned into the frame at 808,1151. It is
	  // cropped off at the source rather than blurred over, so a re-encode can
	  // never bring it back; the cost is the bottom 210px of a pattern that
	  // repeats anyway.
	  crop: '1080:1140:0:0',
	  src: '/Users/farah/Downloads/recording-1788202824159.mp4' },

	// Pixel-art loops written in code, kept together as one small series.
	{ slug: 'play-better', sound: true, title: 'Play Better', label: LABELS.code, w: 1080, h: 1350, dur: '0:16',
	  src: `${CODE_ART}/claw.mp4` },
	{ slug: 'dont-get-hit', sound: true, title: 'Don\u2019t Get Hit', label: LABELS.code, w: 1080, h: 1350, dur: '0:14',
	  src: `${CODE_ART}/frog.mp4` },
	// the master's filename has a literal backslash before the extension
	{ slug: 'snake-dub', sound: true, title: 'Snake Dub', label: LABELS.code, w: 1080, h: 1350, dur: '0:16',
	  src: `${CODE_ART}/snakedub\\.mp4` },

	{ slug: 'apocalypse', sound: true, title: 'What\u2019s Left of Apocalypse', label: LABELS.ai, w: 1176, h: 1756, dur: '0:05',
	  src: `${DESKTOP}/SIDEWORK/AI/Whats Left of Apocalypse.mp4` },
	{ slug: 'ai-art-3', title: 'Floating Bath', label: LABELS.ai, w: 1920, h: 1080, dur: '0:06', src: `${WORK}/ai art 3.mp4` },
	{ slug: 'ai-art-5', title: 'Uncomfortable Kisses', label: LABELS.ai, w: 1920, h: 1080, dur: '0:06', src: `${WORK}/ai art 5.mp4` },
	{ slug: 'ai-art-6', title: 'Fashion Shoot Gone Wrong', label: LABELS.ai, w: 1764, h: 1176, dur: '0:08', src: `${WORK}/ai art 6.mp4` },
	{ slug: 'ai-art-7', title: 'Prêt-à-Destroy Runway', label: LABELS.ai, w: 1764, h: 1176, dur: '0:05', src: `${WORK}/ai art 7.mp4` },
	{ slug: 'ai-art-8', title: 'Prêt-à-Destroy 2 Runway', label: LABELS.ai, w: 1764, h: 1176, dur: '0:05', src: `${WORK}/ai art 8.mp4` },
	{ slug: 'ai-art-10', title: 'Intoxicated Runway', label: LABELS.ai, w: 1660, h: 1244, dur: '0:06', src: `${WORK}/ai art 10 .mp4` },
	{ slug: 'ai-art-11', title: 'Reflective Runway', label: LABELS.ai, w: 1660, h: 1244, dur: '0:06', src: `${WORK}/ai art 11.mp4` },
	{ slug: 'ai-art-12', title: 'Open Your Mouth', label: LABELS.ai, w: 1920, h: 1080, dur: '0:10', src: `${WORK}/ai art 12.mp4` },
].map((item) => ({ ...item, portrait: item.h > item.w, group: CAMERA.has(item.slug) ? 'camera' : 'made' }));

// The two halves of the section: what was pointed at something real and
// cut, and what was made from nothing. Listed by slug rather than sniffed
// out of the label, because the labels carry client names too.
export const groups = [
	{
		id: 'camera',
		title: 'Shot & edited',
		note: 'Events, brands and places, on a Sony A7 III',
	},
	{
		id: 'made',
		title: 'Visuals & AI',
		note: 'Motion design, creative coding and AI-generated film',
	},
];

export const sections = [
	{
		slug: 'graphic-design',
		title: 'Graphic Design',
		blurb: 'Branding, illustration and poster design.',
		// derived, never hand-counted
		count: graphicProjects.length,
		unit: 'projects',
	},
	{
		slug: 'art-direction-content',
		title: 'Art Direction & Content',
		blurb: 'Videography, motion and AI-generated work.',
		count: artDirection.length,
		unit: 'pieces',
	},
];
