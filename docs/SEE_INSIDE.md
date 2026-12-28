# See inside — view-only vs gated

Rule (owner direction, 28 Dec 2026): See inside runs the real app logic
in the phone on the website. Browse/view freely. Creating, posting,
buying, saving, messaging or transacting prompts: get the app for full
use (Store install / waitlist). Apps needing login route to their web
portal inside Connexa Hub; existing users sign in there when that
portal is live, new users join the waitlist immediately. Unverified /
not-yet-testable apps stay honest preview.

Native Android binaries cannot execute in a browser, so each app below
ships its real core logic as a runnable web build in the phone
(`src/preview/LivePreview.tsx`) — same calculations, navigation and
rules as the app, not screenshots and not a simulation of results.
Nothing in a preview fakes a saved, posted or paid outcome.

| App | Free in phone | Gated → install/waitlist | Login portal |
|---|---|---|---|
| Buildora | Tabs Plan/Messages/Home/Alerts/Profile, project stages, wall block calculator (450×225 + 10mm joint, 5% waste) | Post site report, add to BOQ, reply/message, approve stage | `/buildora/portal` — web sign-in opens when backend is live; until then sign-in stays in app, new users waitlist |
| BOQQuote | Scope switch (isolated worlds), quote quantity/rate calculation | Save/share quote, create records | None — no account needed |
| UNGRID | Drawer search, knob-alphabet filter | Open apps, set as launcher, save layout | None |
| Cairn | Recents grouped by direction, All/Incoming/Outgoing/Missed filter | Call, save contact | None |
| Lucent | Library, play/pause, seekbar | Download, vault, PiP | None |

Install links are the verified direct APK releases in
`src/data/products.ts` (Buildora, BOQQuote, UNGRID, Cairn, Lucent) and
move at every release, checking Issue #1 comments first.
