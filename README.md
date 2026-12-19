# e2e aria-disabled repro

Reproduces how [e2e](https://github.com/e2e-inc/e2e)'s Chromium engine refuses `click()` and `fill()` on elements its own `toBeEnabled()` and `toBeEditable()` pass, when an `aria-disabled` or `aria-readonly` does not apply to their role. Issue: TBD.

```bash
npm install
npm test
```

`app/index.html` is a static page: a heading inside `<div aria-disabled="true">`, a `contenteditable` with `aria-readonly="true"` and no role, and a `<span>` inside `<li role="menuitem" aria-disabled="true">`. `tests/aria-disabled.e2e.ts` asserts each one, then acts on it. The config runs it on two targets:

| Target | Engine path | Result |
| --- | --- | --- |
| `webkit` | Playwright | 3 passed |
| `chromium` | direct CDP | 3 failed, each after the full action timeout (~30 s) |

```
 ✓ |webkit| tests/aria-disabled.e2e.ts (3 tests) 1.48s
 ❯ |chromium| tests/aria-disabled.e2e.ts (3 tests | 3 failed) 89.53s

 FAIL  |chromium| tests/aria-disabled.e2e.ts > click() reaches a heading inside an aria-disabled container
ACTION_FAILED: the element cannot take the action: it is disabled: getByRole("heading", name: "Pro plan")

 FAIL  |chromium| tests/aria-disabled.e2e.ts > fill() types into an editing host with aria-readonly and no role
ACTION_FAILED: the element cannot take the action: it is read-only: getByLabel("Note")

 FAIL  |chromium| tests/aria-disabled.e2e.ts > click() reaches a span inside an aria-disabled menuitem
ACTION_FAILED: the element cannot take the action: it is disabled: getByText("Archive")
```

Expected: all 6 pass. A heading and a plain `<span>` take no disabled state, and `aria-readonly` does not apply to an editing host with no role. The WebKit target and e2e's own assertions agree on that.

Checked with e2e 0.27.0-nightly-20261219031729 and @e2e-dev/web 0.18.0-nightly-20261219031729 from npm, Chromium 160.0.8195.19, on Node 24 (`.nvmrc`). The CDP engine is not in a stable release yet, so this repository pins the nightly. With the stable e2e 0.26.1 and @e2e-dev/web 0.17.2, where Chromium still runs through Playwright, all 6 pass.
