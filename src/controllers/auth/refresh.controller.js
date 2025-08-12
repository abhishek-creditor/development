// routes: POST /api/auth/refresh
const express = require('express');
const router = express.Router();
const {
  findRefreshToken,
  createRefreshToken,
  revokeTokenById,
  generateAccessToken
} = require('../../helpers/auth/auth.function');

router.post('/refresh', async (req, res) => {
  try {
    const raw = req.cookies['refresh_token'];
    if (!raw) return res.status(401).json({ message: 'No refresh token' });

    const dbToken = await findRefreshToken(raw);
    if (!dbToken) {
      // token invalid or revoked
      return res.status(401).json({ message: 'Invalid refresh token' });
    }

    // rotate: revoke old, create new
    await revokeTokenById(dbToken.id);
    const { token: newRefreshRaw } = await createRefreshToken(dbToken.userId);

    const user = { id: dbToken.userId, email: '' };
    const newAccess = generateAccessToken(user);

    const accessExpiresMs = 1000 * 60 * parseInt(process.env.JWT_ACCESS_SECRET || '15');
    const refreshExpiresMs = 1000 * 60 * 60 * 24 * parseInt(process.env.JWT_REFRESH_SECRET || '30');

    res.cookie('access_token', newAccess, ACCESS_COOKIE_OPTS(accessExpiresMs));
    res.cookie('refresh_token', newRefreshRaw, REFRESH_COOKIE_OPTS(refreshExpiresMs));

    return res.json({ success: true, message: 'Tokens rotated' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;
