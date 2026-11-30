const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const script = fs.readFileSync(`${__dirname}/script.js`, 'utf8');

function navigate({ id, sectionHeight, sectionTop, introTop, reducedMotion = false }) {
  let click;
  let scroll;
  let prevented = false;
  const anchor = {
    addEventListener: (event, handler) => { click = handler; },
    getAttribute: () => `#${id}`
  };
  const intro = { getBoundingClientRect: () => ({ top: introTop }) };
  const section = {
    getBoundingClientRect: () => ({ top: sectionTop, height: sectionHeight }),
    firstElementChild: { firstElementChild: intro }
  };
  const document = {
    addEventListener: (event, handler) => handler(),
    getElementById: id => id === 'main-navbar'
      ? { getBoundingClientRect: () => ({ height: 80 }) }
      : null,
    querySelectorAll: selector => selector === 'a[href^="#"]' ? [anchor] : [],
    querySelector: selector => selector === `#${id}` ? section : null
  };
  const window = {
    innerHeight: 680,
    scrollY: 100,
    addEventListener: () => {},
    matchMedia: () => ({ matches: reducedMotion }),
    scrollTo: options => { scroll = options; }
  };
  vm.runInNewContext(script, { document, window });
  click.call(anchor, { preventDefault: () => { prevented = true; } });
  assert.equal(prevented, true);
  return scroll;
}

test('long sections show their introduction below the navigation bar', () => {
  const result = navigate({ id: 'servicios', sectionHeight: 1000, sectionTop: 500, introTop: 572 });
  assert.equal(result.top, 532);
  assert.equal(result.behavior, 'smooth');
});

test('short sections are centered in the space below the navigation bar', () => {
  const result = navigate({ id: 'preguntas', sectionHeight: 400, sectionTop: 500, introTop: 572 });
  assert.equal(result.top, 420);
});

test('inicio returns to the top and reduced motion disables animation', () => {
  const result = navigate({ id: 'inicio', sectionHeight: 1000, sectionTop: 500, introTop: 572, reducedMotion: true });
  assert.equal(result.top, 0);
  assert.equal(result.behavior, 'instant');
});
