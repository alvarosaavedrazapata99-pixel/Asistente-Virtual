// Rate limiting: 5 requests per minute per IP
// Token bucket algorithm

const limits = new Map();

export function rateLimit(req, res, next) {
  const ip = req.socket.remoteAddress || req.connection.remoteAddress;
  const now = Date.now();

  let userLimit = limits.get(ip);

  if (!userLimit || now > userLimit.resetTime) {
    userLimit = {
      count: 0,
      resetTime: now + 60000, // 1 minute
      tokens: 5,
    };
  }

  if (userLimit.tokens <= 0) {
    res.writeHead(429, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      success: false,
      error: 'Too many requests. Max 5 per minute.',
    }));
    return false;
  }

  userLimit.tokens--;
  limits.set(ip, userLimit);

  // Add reset header
  res.setHeader('X-RateLimit-Remaining', Math.max(0, userLimit.tokens));
  res.setHeader('X-RateLimit-Reset', userLimit.resetTime);

  return true;
}

// Cleanup old entries every 5 minutes
setInterval(() => {
  const now = Date.now();
  for (const [ip, limit] of limits.entries()) {
    if (now > limit.resetTime) {
      limits.delete(ip);
    }
  }
}, 300000);
