// Same logic as the website (discord-video-player): pick a random link, refresh it, make sure it still works.
const DB_URL = 'https://raw.githubusercontent.com/TomerGamerTV/database/main/discord_cdn_links.txt';

function parseLinks(text) {
  return text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
}

async function refreshLink(token, url) {
  const res = await fetch('https://discord.com/api/v9/attachments/refresh-urls', {
    method: 'POST',
    headers: { Authorization: `Bot ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ attachment_urls: [url] }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data.refreshed_urls?.[0]?.refreshed || null;
}

async function getRandomVideo(token, retries = 5) {
  const res = await fetch(DB_URL);
  if (!res.ok) throw new Error(`Database returned ${res.status}`);
  const links = parseLinks(await res.text());

  for (let i = 0; i < retries && links.length; i++) {
    const link = links[Math.floor(Math.random() * links.length)];
    const url = (await refreshLink(token, link)) || link;
    const head = await fetch(url, { method: 'HEAD' }).catch(() => null);
    if (head?.ok) return url;
  }
  return null;
}

module.exports = { getRandomVideo, parseLinks };
