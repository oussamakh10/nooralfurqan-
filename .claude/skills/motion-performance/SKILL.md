---
name: motion-performance
description: Audit and fix animation jank in CSS/JS of the Nur al-Furqan app (infinite animations, blur/filter, layout-property animation, scroll listeners, rAF loops). Use after adding any animation or when scrolling feels slow.
---
# Motion performance (written for this project; principles after common web-perf guidance)
Rules
1. Animate only `transform` and `opacity`. Never animate width/height/top/left/margin/box-shadow/filter on many elements.
2. No continuous (`infinite`) animation on repeated items (cards, list rows). At most one hero element per screen.
3. `backdrop-filter` and `filter: blur/drop-shadow`: avoid on large or scrolling surfaces; never animate them; keep blur ≤ 8px and one-shot.
4. Do not change an element's size/layout while the user scrolls (it causes jank). No scroll handlers that toggle layout classes.
5. Scroll handlers: passive, throttled by rAF, read-then-write. Prefer IntersectionObserver to pause offscreen work.
6. `will-change` only on the few elements that really animate, not on lists.
7. Respect `prefers-reduced-motion`.
8. Avoid `content-visibility:auto` on cards that must be ready when scrolled (late paint).
Audit commands (run from repo root)
- `grep -nE "infinite" src/parts/*.js` → check each target is not repeated per item.
- `grep -nE "backdrop-filter|blur\(|drop-shadow" src/parts/*.js` → large surfaces / animated?
- `grep -nE "addEventListener\('scroll'" src/parts/*.js` → passive? layout writes?
- Playwright: `document.getAnimations().filter(a=>a.playState==='running'&&a.effect.getTiming().iterations===Infinity).length` per page.
Report format: offending snippet, one-sentence reason, concrete fix.
