const pool = require('../config/db');

exports.createGroup = async (req, res) => {
  const { name } = req.body;
  const creator_id = req.user.id;

  try {
    const newGroup = await pool.query(
      'INSERT INTO groups (name, creator_id) VALUES ($1, $2) RETURNING *',
      [name, creator_id]
    );

    await pool.query(
      'INSERT INTO group_members (group_id, user_id) VALUES ($1, $2)',
      [newGroup.rows[0].id, creator_id]
    );

    res.json(newGroup.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.getGroups = async (req, res) => {
  const user_id = req.user.id;

  try {
    const groups = await pool.query(
      `SELECT g.id, g.name, g.creator_id 
       FROM groups g 
       JOIN group_members gm ON g.id = gm.group_id 
       WHERE gm.user_id = $1`,
      [user_id]
    );

    res.json(groups.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.joinGroup = async (req, res) => {
  const { group_id } = req.body;
  const user_id = req.user.id;

  try {
    await pool.query(
      'INSERT INTO group_members (group_id, user_id) VALUES ($1, $2)',
      [group_id, user_id]
    );

    res.json({ msg: 'Joined group successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server error' });
  }
};
