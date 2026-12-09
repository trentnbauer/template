# __APP__ UI conventions

Keep new screens consistent with the rest of the app. Colours, type and spacing live as CSS tokens in `web/src/styles.css`; theme switching is in `web/src/theme.ts`. Reuse shared components before writing another one. The general rules below are shared by every app built from the template (taken from Frames); add this app's own rules under *App-specific* at the end.

## Theme

- Every app has a **Light / Dark switch** (and System). It sits in the header just before the user menu and also in Settings. The first visit follows `prefers-color-scheme`; the choice is then saved in the browser. A small inline script applies it before first paint, so the page never flashes the wrong theme.
- Use the tokens (`--page`, `--surface`, `--text`, `--muted`, `--outline`, `--btn-bg`, `--danger`, `--danger-fg`, …), never colours specific to one screen. Check both themes, including hover, focus and disabled states. User content (photos, images) is never changed by the theme.

## Layout and controls

- **One primary action per screen.** Controls come in three sizes: md (40px) in toolbars, sm (32px) inside rows and popovers, lg (48px) only for the page's single primary action.
- **One toast slot** for every short message: top centre, 24px below the header.
- **Every dialog** is the shared `Modal` (or a `Sheet` on a phone), never the browser's own confirm, prompt or alert.
  - Cancel, Escape and clicking outside leave the pending action untouched.
  - Focus is trapped in the topmost modal and returned to where it was afterwards.
  - A confirmation opened on top of another modal never closes the one under it.
- **Keyboard hints:** a shortcut's key cap (`.kbd`) sits 12px after its button, never inside it.
- **Settings an environment variable sets** show as locked, with the variable's name, and say that the environment wins on restart.

## Removing data

- Anything that removes data uses red (`--danger`, with `--danger-fg` text on filled buttons) and the ⚠ warning icon, which has an aria-label of "Warning". The confirm button carries the icon before its label.
- The copy says what happens: "goes to Recently removed", or "can't be undone" when nothing is recoverable.

## AI-derived data

Put **✦** *before* data an AI produced, and only when it did. Data a person typed never gets the mark, even after it is saved. An icon-only mark needs an accessible label, such as "Suggested by AI". Accepting, rejecting and removing use their own controls, separate from the mark.

## Sign-in and account security

- Sign-in forms:
  - labelled fields and a real submit button;
  - password-manager autocomplete works;
  - the Turnstile widget sits above the button and follows the current theme.
- Authenticator QR codes are generated in the browser, with a white border in both themes.
- Recovery codes are shown once, and the page says so.

## Demo

The GitHub Pages demo runs this same UI. It shows a banner (sample data, resets on reload, built from version X). Actions that need a server stay visible, and say "not available in the demo" when used. They are never hidden.

## Checking

Check visible changes in the real app, in both themes, with long names and on a narrow (phone) screen. New controls must not overlap text or push neighbouring actions around.

## App-specific

Add this app's own screens and patterns here.
