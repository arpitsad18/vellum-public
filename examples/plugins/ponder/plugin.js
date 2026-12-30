// Vellum community plugin example. No build step: plain ES module.
// `window.Vellum.registerPlugin(id, { mount(el, ctx), unmount? })` is called when your card appears on Today.
window.Vellum.registerPlugin('ponder', {
  mount(el, ctx) {
    const prompts = [
      'Which mechanism did you almost understand today — and what would make it click?',
      'Teach the last question you missed to an imaginary classmate in two sentences.',
      'What is one thread from yesterday that deserves a five-minute review?',
      'Where did you guess today? Guesses are clues.',
      'Name one thing that felt easier than last week.',
      'What would make tomorrow’s first thirty minutes kind to your future self?',
    ];
    const text = prompts[new Date().getDate() % prompts.length];
    el.innerHTML = `<div class="eyebrow">Ponder prompt</div>
      <div class="plugin-quote">${ctx.esc(text)}</div>
      <div class="plugin-by">Community plugin · Ponder Prompt</div>`;
  },
});
