import fs from 'node:fs';

const text = `MIDNIGHT PANTRY RESCUE CARD
Title: 10-Minute Peanut Butter Miso Noodles
Serves: 1 tired human
Pantry: noodles, peanut butter, soy sauce, chili flakes, sugar/honey, vinegar/lime.
Rescue Sauce: 1 tbsp peanut butter + 1 tsp soy/miso + 1 tsp sweet + 1 tsp acid + 2 tbsp hot noodle water.
Steps: 1) Boil noodles. 2) Whisk sauce in mug. 3) Toss hot noodles in sauce. 4) Top with crunch (crackers/nuts) if found.
Mood: chaotic, cozy, saved. Crisis averted.`;

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', text, 'utf8');
