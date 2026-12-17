// /api/notifications — per-user inbox shared by all roles.
import { Router } from 'express';
import { all, get, run } from '../db.js';
import { asyncH, fail } from '../lib.js';
import { requireAuth } from '../middleware.js';

const router = Router();
router.use(requireAuth);

router.get(
  '/',
  asyncH(async (req, res) => {
    const limit = Math.min(100, Number(req.query.limit) || 50);
    const rows = all(
      'SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC, id DESC LIMIT ?',
      req.user.id,
      limit,
    ).map((r) => ({
      id: r.id,
      type: r.type,
      payload: JSON.parse(r.payload || '{}'),
      link: r.link,
      read: !!r.read,
      createdAt: r.created_at,
    }));
    const unread = get('SELECT COUNT(*) AS c FROM notifications WHERE user_id = ? AND read = 0', req.user.id).c;
    res.json({ items: rows, unread });
  }),
);

router.post('/read', (req, res) => {
  const { ids, all: markAll } = req.body || {};
  if (markAll) {
    run('UPDATE notifications SET read = 1 WHERE user_id = ?', req.user.id);
  } else if (Array.isArray(ids) && ids.length) {
    const placeholders = ids.map(() => '?').join(',');
    run(`UPDATE notifications SET read = 1 WHERE user_id = ? AND id IN (${placeholders})`, req.user.id, ...ids.map(Number));
  } else {
    throw fail(400, 'VALIDATION', 'Provide ids or all=true.');
  }
  res.json({ ok: true });
});

export default router;
