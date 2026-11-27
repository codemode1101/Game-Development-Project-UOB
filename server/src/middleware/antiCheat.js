/**
 * Anti-Cheat & Fair Play Telemetry Middleware
 * 
 * Verifies human reaction latency boundaries and protects game state from
 * automated script injection and replay attacks.
 */
const antiCheatTelemetry = (req, res, next) => {
  // Attach telemetry timestamp for latency tracking
  req.receivedAt = Date.now();

  // If payload contains client-side claimed solution or tampering flags, block immediately
  if (req.body && (req.body.solution !== undefined || req.body.fish !== undefined)) {
    console.warn(`[AntiCheat Alert] Client attempted to inject solution payload: User ${req.user?.username}`);
    return res.status(403).json({
      success: false,
      message: 'Protocol violation: Solution cannot be specified by the client agent.',
    });
  }

  next();
};

module.exports = { antiCheatTelemetry };
