// Simple sliding-window limiter per socket, per event type
const buckets = new Map(); // socket.id -> { count, windowStart }

const isRateLimited = (socketId, limit = 10, windowMs = 10000) => {
  const now = Date.now();
  const entry = buckets.get(socketId);

  if (!entry || now - entry.windowStart > windowMs) {
    buckets.set(socketId, { count: 1, windowStart: now });
    return false;
  }

  entry.count += 1;
  if (entry.count > limit) {
    return true;
  }

  return false;
};

const clearSocket = (socketId) => buckets.delete(socketId);

module.exports = { isRateLimited, clearSocket };