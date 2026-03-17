// Gmail API Service — fetches and processes real email data

const BASE = 'https://www.googleapis.com/gmail/v1/users/me';

async function gmailFetch(path, token) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`Gmail API error: ${res.status}`);
  return res.json();
}

// Extract a header value by name from Gmail message headers
function getHeader(headers, name) {
  const h = headers.find(h => h.name.toLowerCase() === name.toLowerCase());
  return h ? h.value : '';
}

// Fetch list of message IDs (up to maxResults)
export async function fetchMessageIds(token, maxResults = 200) {
  const data = await gmailFetch(`/messages?maxResults=${maxResults}&q=in:inbox OR in:sent`, token);
  return data.messages || [];
}

// Fetch metadata for a single message (headers + snippet only — fast)
export async function fetchMessageMeta(token, messageId) {
  return gmailFetch(
    `/messages/${messageId}?format=metadata&metadataHeaders=From&metadataHeaders=To&metadataHeaders=Subject&metadataHeaders=Date&metadataHeaders=List-Unsubscribe`,
    token
  );
}

// Fetch a batch of message metadata in parallel (chunked to avoid rate limiting)
export async function fetchEmailsBatch(token, messageIds, onProgress) {
  const results = [];
  const CHUNK = 10;
  for (let i = 0; i < messageIds.length; i += CHUNK) {
    const chunk = messageIds.slice(i, i + CHUNK);
    const resolved = await Promise.all(chunk.map(m => fetchMessageMeta(token, m.id).catch(() => null)));
    results.push(...resolved.filter(Boolean));
    if (onProgress) onProgress(Math.min(i + CHUNK, messageIds.length), messageIds.length);
  }
  return results;
}

// Parse a raw Gmail message into a clean object
export function parseMessage(msg) {
  const headers = msg.payload?.headers || [];
  const from = getHeader(headers, 'From');
  const to = getHeader(headers, 'To');
  const subject = getHeader(headers, 'Subject') || '(no subject)';
  const date = getHeader(headers, 'Date');
  const listUnsub = getHeader(headers, 'List-Unsubscribe');
  const labels = msg.labelIds || [];
  const snippet = msg.snippet || '';
  const isRead = !labels.includes('UNREAD');
  const isImportant = labels.includes('IMPORTANT') || labels.includes('STARRED');
  const isSent = labels.includes('SENT');
  const isSpam = labels.includes('SPAM');
  const isPromo = labels.includes('CATEGORY_PROMOTIONS');
  const isSocial = labels.includes('CATEGORY_SOCIAL');

  // Extract email address from "Name <email>" format
  const fromEmail = (from.match(/<(.+?)>/) || [])[1] || from;
  const fromDomain = fromEmail.split('@')[1]?.toLowerCase() || '';
  const fromName = from.replace(/<.+>/, '').trim().replace(/"/g, '') || fromEmail;

  return {
    id: msg.id,
    from,
    fromEmail,
    fromDomain,
    fromName,
    to,
    subject,
    date: date ? new Date(date) : new Date(),
    snippet,
    labels,
    listUnsub: !!listUnsub,
    isRead,
    isImportant,
    isSent,
    isSpam,
    isPromo,
    isSocial,
  };
}
