// The decode the FXRXH mark makes when it swaps its vowels to FARAH.
// Shared, so the mark and anything else that scrambles cannot drift apart:
// change a number here and both move together.

// Capitals and a few symbols — the symbols are what give it its teletype
// character. Similar in width, so a slot does not jitter while it cycles.
export const GLYPHS = 'AXKWMNVYZH8#%&'.split('');

// Stepped rather than smooth: a frame every 55ms is what makes it read as
// something decoding rather than as a crossfade.
export const TICK = 55;
export const SCRAMBLE = 380;

export const randomGlyph = () => GLYPHS[(Math.random() * GLYPHS.length) | 0];

/**
 * Run the mark's decode over an element's text and settle back on it.
 * Spaces and punctuation are left alone, so the shape of the words stays
 * readable while the letters churn.
 *
 * Returns a function that stops the run and restores the text, for when
 * the pointer leaves before it has finished.
 */
export function scrambleText(el, { tick = TICK, duration = SCRAMBLE } = {}) {
	const original = el.dataset.scrambleText ?? el.textContent;
	el.dataset.scrambleText = original;

	const chars = [...original];
	const keep = (c) => !/[a-z0-9]/i.test(c);

	// Lock the box before the glyphs start changing, or a proportional face
	// makes the whole row breathe in and out as it runs.
	const width = el.getBoundingClientRect().width;
	if (width) {
		el.style.display = 'inline-block';
		el.style.width = `${width}px`;
		// Random glyphs are wider than the letters they stand in for, so
		// without this the word breaks onto a second line mid-decode and the
		// row jumps. The box is already pinned, so clip rather than wrap.
		el.style.whiteSpace = 'nowrap';
		el.style.overflow = 'hidden';
	}

	const started = performance.now();
	let timer = 0;

	const stop = () => {
		clearTimeout(timer);
		el.textContent = original;
		el.style.width = '';
		el.style.display = '';
		el.style.whiteSpace = '';
		el.style.overflow = '';
	};

	const step = () => {
		if (performance.now() - started >= duration) return stop();
		el.textContent = chars.map((c) => (keep(c) ? c : randomGlyph())).join('');
		timer = setTimeout(step, tick);
	};

	step();
	return stop;
}
