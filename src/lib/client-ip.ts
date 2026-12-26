// Platform verified client IP extraction and CIDR matching.
// Pure helpers with no Node imports so Edge middleware can use them too.

export function normalizeIp(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let ip = raw.trim().toLowerCase();
  if (!ip) return null;
  if (ip.startsWith("[") && ip.includes("]")) {
    ip = ip.slice(1, ip.indexOf("]"));
  }
  const zoneIdx = ip.indexOf("%");
  if (zoneIdx !== -1) ip = ip.slice(0, zoneIdx);
  if (ip.startsWith("::ffff:") && ip.slice(7).includes(".")) {
    ip = ip.slice(7);
  }
  return parseIp(ip) ? ip : null;
}

function parseIpv4(ip: string): bigint | null {
  const parts = ip.split(".");
  if (parts.length !== 4) return null;
  let value = 0n;
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null;
    const octet = Number(part);
    if (octet > 255) return null;
    value = (value << 8n) | BigInt(octet);
  }
  return value;
}

function parseIpv6(ip: string): bigint | null {
  let addr = ip;
  // Embedded IPv4 tail, for example ::ffff:192.0.2.1 handled earlier, or 64:ff9b::192.0.2.1
  if (addr.includes(".")) {
    const lastColon = addr.lastIndexOf(":");
    if (lastColon === -1) return null;
    const v4 = parseIpv4(addr.slice(lastColon + 1));
    if (v4 === null) return null;
    const hi = Number((v4 >> 16n) & 0xffffn).toString(16);
    const lo = Number(v4 & 0xffffn).toString(16);
    addr = `${addr.slice(0, lastColon)}:${hi}:${lo}`;
  }
  const halves = addr.split("::");
  if (halves.length > 2) return null;
  const head = halves[0] ? halves[0].split(":") : [];
  const tail = halves.length === 2 && halves[1] ? halves[1].split(":") : [];
  let groups: string[];
  if (halves.length === 2) {
    const missing = 8 - head.length - tail.length;
    if (missing < 1) return null;
    groups = [...head, ...Array(missing).fill("0"), ...tail];
  } else {
    groups = head;
  }
  if (groups.length !== 8) return null;
  let value = 0n;
  for (const group of groups) {
    if (!/^[0-9a-f]{1,4}$/.test(group)) return null;
    value = (value << 16n) | BigInt(parseInt(group, 16));
  }
  return value;
}

function parseIp(ip: string): { value: bigint; bits: number } | null {
  if (ip.includes(":")) {
    const value = parseIpv6(ip);
    return value === null ? null : { value, bits: 128 };
  }
  const value = parseIpv4(ip);
  return value === null ? null : { value, bits: 32 };
}

export function ipInCidr(clientIp: string, cidr: string): boolean {
  const slash = cidr.lastIndexOf("/");
  if (slash === -1) return false;
  const networkRaw = normalizeIp(cidr.slice(0, slash));
  const prefix = Number(cidr.slice(slash + 1));
  const clientRaw = normalizeIp(clientIp);
  if (!networkRaw || !clientRaw || !Number.isInteger(prefix)) return false;
  const network = parseIp(networkRaw);
  const client = parseIp(clientRaw);
  if (!network || !client || network.bits !== client.bits) return false;
  if (prefix < 0 || prefix > network.bits) return false;
  if (prefix === 0) return true;
  const shift = BigInt(network.bits - prefix);
  return network.value >> shift === client.value >> shift;
}

export function isIpAllowed(
  clientIp: string | null,
  allowedListStr: string,
  options: { allowLocalhost?: boolean } = {}
): boolean {
  const allowed = allowedListStr.split(",").map((s) => s.trim()).filter(Boolean);
  if (allowed.length === 0) return true;
  const ip = normalizeIp(clientIp);
  if (!ip) return false;
  if (options.allowLocalhost && (ip === "127.0.0.1" || ip === "::1")) return true;
  for (const item of allowed) {
    if (item.includes("/")) {
      if (ipInCidr(ip, item)) return true;
    } else if (normalizeIp(item) === ip) {
      return true;
    }
  }
  return false;
}

function firstForwarded(value: string | null): string | null {
  if (!value) return null;
  return normalizeIp(value.split(",")[0]);
}

// Prefer headers the hosting platform sets itself. The plain
// x-forwarded-for header is client controlled unless a trusted proxy
// overwrites it, so it is only trusted outside production.
export function getClientIpFromHeaders(
  headers: Headers,
  fallbackIp?: string | null
): string {
  const vercelIp = firstForwarded(headers.get("x-vercel-forwarded-for"));
  if (vercelIp) return vercelIp;
  const realIp = normalizeIp(headers.get("x-real-ip"));
  if (realIp) return realIp;
  const platformIp = normalizeIp(fallbackIp);
  if (platformIp) return platformIp;
  if (process.env.NODE_ENV !== "production") {
    const forwarded = firstForwarded(headers.get("x-forwarded-for"));
    if (forwarded) return forwarded;
    return "127.0.0.1";
  }
  return "unknown";
}
