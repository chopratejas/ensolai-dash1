// Refreshes the listings built into the page. The browser also asks for newer ones, so a failure here is not fatal.
import { writeFileSync } from 'node:fs';

try {
  const reply = await fetch('https://app.ensol.ai/api/open-opportunities', { signal: AbortSignal.timeout(25000) });
  if (!reply.ok) throw new Error(`status ${reply.status}`);
  const feed = await reply.json();
  if (feed.items.length < 20) throw new Error(`only ${feed.items.length} listings`);
  writeFileSync('src/data/listings.json', JSON.stringify(feed));
  console.log(`listings: ${feed.items.length} from ${feed.day}`);
} catch (error) {
  console.warn(`listings: kept the saved copy (${error.message})`);
}
