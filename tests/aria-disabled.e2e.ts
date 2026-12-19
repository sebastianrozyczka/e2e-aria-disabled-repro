import { test } from '@e2e-dev/web';
import { expect } from 'e2e';

test('click() reaches a heading inside an aria-disabled container', async ({ app, screen }) => {
  await app.open();
  const heading = screen.getByRole('heading', 'Pro plan');
  await expect(heading).toBeEnabled();
  // chromium: ACTION_FAILED: the element cannot take the action: it is disabled
  await heading.click();
  await expect(screen.getByRole('status')).toHaveText('picked');
});

test('fill() types into an editing host with aria-readonly and no role', async ({ app, screen }) => {
  await app.open();
  const note = screen.getByLabel('Note');
  await expect(note).toBeEditable();
  // chromium: ACTION_FAILED: the element cannot take the action: it is read-only
  await note.fill('hello');
  await expect(note).toHaveText('hello');
});

test('click() reaches a span inside an aria-disabled menuitem', async ({ app, screen }) => {
  await app.open();
  const label = screen.getByText('Archive');
  await expect(label).toBeEnabled();
  // chromium: ACTION_FAILED: the element cannot take the action: it is disabled
  await label.click();
  await expect(screen.getByRole('status')).toHaveText('archived');
});
