const WINDOW_MS = 75_000;
const MAX_VIEWERS = 5000;

export class Viewers {
  constructor() {
    this.seen = new Map();
  }

  async fetch(request) {
    const { id, leave } = await request.json();
    const now = Date.now();
    for (const [key, at] of this.seen) if (now - at > WINDOW_MS) this.seen.delete(key);
    if (leave) this.seen.delete(id);
    else if (this.seen.has(id) || this.seen.size < MAX_VIEWERS) this.seen.set(id, now);
    return Response.json({ count: this.seen.size });
  }
}
