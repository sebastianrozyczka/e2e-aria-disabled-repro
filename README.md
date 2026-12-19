# e2e aria-disabled repro

Reproduces how [e2e](https://github.com/e2e-inc/e2e)'s Chromium engine refuses `click()` and `fill()` on elements its own `toBeEnabled()` and `toBeEditable()` pass, when an `aria-disabled` or `aria-readonly` does not apply to their role. Issue: [e2e-inc/e2e#3506](https://github.com/e2e-inc/e2e/issues/3506).

```bash
npm install
npm test
```

`app/index.html` is a static page: a heading inside `<div aria-disabled="true">`, and a `contenteditable` with `aria-readonly="true"` and no role. `tests/aria-disabled.e2e.ts` asserts each one, then acts on it. The config runs it on two targets:

| Target | Engine path | Result |
| --- | --- | --- |
| `webkit` | Playwright | 2 passed |
| `chromium` | direct CDP | 2 failed, each after the full action timeout (~30 s) |

```
 ✓ |webkit| tests/aria-disabled.e2e.ts (2 tests) 883ms
 ❯ |chromium| tests/aria-disabled.e2e.ts (2 tests | 2 failed) 59.73s

 FAIL  |chromium| tests/aria-disabled.e2e.ts > click() reaches a heading inside an aria-disabled container
ACTION_FAILED: the element cannot take the action: it is disabled: getByRole("heading", name: "Pro plan")

 FAIL  |chromium| tests/aria-disabled.e2e.ts > fill() types into an editing host with aria-readonly and no role
ACTION_FAILED: the element cannot take the action: it is read-only: getByLabel("Note")
```

Expected: all 4 pass. A heading takes no disabled state, and `aria-readonly` does not apply to an editing host with no role. The WebKit target and e2e's own assertions agree on that.

Checked with e2e 0.27.0-nightly-20261219031729 and @e2e-dev/web 0.18.0-nightly-20261219031729 from npm, Chromium 160.0.8195.19, on Node 24 (`.nvmrc`). The CDP engine is not in a stable release yet, so this repository pins the nightly. With the stable e2e 0.26.1 and @e2e-dev/web 0.17.2, where Chromium still runs through Playwright, all 4 pass.
