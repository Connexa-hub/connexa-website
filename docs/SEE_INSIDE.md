# See inside — owner approach, 28 Dec 2026

One clean app page only — no second screen/section below any app page.

- **Everneed** is the only app ready as a website with full preview: the
  complete real app in the phone, and See inside takes the visitor to
  the Everneed web portal inside the Connexa Hub website.
- **Every other app** (Buildora, BOQQuote, UNGRID, Cairn, Lucent and the
  rest): See inside is Play-Store-style real screenshots — swipeable
  carousel, tap to view full, swipe through. The Store shows the same
  swipeable screenshots per app.
- Screenshots come from real emulator runs / real app renders, committed
  in `src/data/shots.ts`. No fake previews: an app with no clean capture
  yet shows the honest "screenshots coming" card until its real shots land.
  Current: Buildora, BOQQuote, UNGRID and Cairn real shots in (Buildora
  and Cairn are real self-test renders with demo data; emulator frames
  showing system dialogs were not used); Lucent real shots already in
  its world.
- Install links are the verified direct APK releases in
  `src/data/products.ts` and move at every release, checking Issue #1
  comments first.
