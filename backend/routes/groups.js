const express = require('express');
const router = express.Router();
const pool = require('../db');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT DISTINCT g.id, g.name, g.created_by, g.created_at
       FROM groups g
       LEFT JOIN group_members gm ON g.id = gm.group_id
       WHERE gm.user_id = $1 OR g.created_by = $1
       ORDER BY g.created_at DESC`,
      [req.user.id]
    );
    
    res.json(result.rows);
  } catch (err) {
    console.error('Get groups error:', err.message);
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

router.post('/create', auth, async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ msg: 'Group name is required' });
    }

    const groupResult = await pool.query(
      'INSERT INTO groups (name, created_by) VALUES ($1, $2) RETURNING *',
      [name, req.user.id]
    );

    const group = groupResult.rows[0];

    await pool.query(
      'INSERT INTO group_members (group_id, user_id) VALUES ($1, $2)',
      [group.id, req.user.id]
    );

    console.log('✅ Group created:', group);
    res.json(group);
  } catch (err) {
    console.error('Create group error:', err.message);
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

router.post('/join', auth, async (req, res) => {
  try {
    const { group_id } = req.body;

    if (!group_id) {
      return res.status(400).json({ msg: 'Group ID is required' });
    }

    const groupCheck = await pool.query(
      'SELECT * FROM groups WHERE id = $1',
      [group_id]
    );

    if (groupCheck.rows.length === 0) {
      return res.status(404).json({ msg: 'Group not found' });
    }

    const memberCheck = await pool.query(
      'SELECT * FROM group_members WHERE group_id = $1 AND user_id = $2',
      [group_id, req.user.id]
    );

    if (memberCheck.rows.length > 0) {
      return res.status(400).json({ msg: 'Already a member of this group' });
    }

    await pool.query(
      'INSERT INTO group_members (group_id, user_id) VALUES ($1, $2)',
      [group_id, req.user.id]
    );

    res.json({ msg: 'Successfully joined group' });
  } catch (err) {
    console.error('Join group error:', err.message);
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

router.get('/:id/members', auth, async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT u.id, u.name, u.email, gm.joined_at
       FROM group_members gm
       JOIN users u ON gm.user_id = u.id
       WHERE gm.group_id = $1
       ORDER BY gm.joined_at`,
      [id]
    );

    res.json(result.rows);
  } catch (err) {
    console.error('Get group members error:', err.message);
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

module.exports = router;
