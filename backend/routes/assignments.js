const express = require('express');
const router = express.Router();
const pool = require('../db');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM assignments ORDER BY id DESC'
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Get assignments error:', err.message);
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

router.post('/create', auth, async (req, res) => {
  try {
    const { title, description, due_date, onedrive_link } = req.body;

    console.log('📝 Create assignment request:', { title, description, due_date, onedrive_link, user: req.user.id });

    // Validation
    if (!title || !due_date) {
      console.log('❌ Validation failed: Missing required fields');
      return res.status(400).json({ msg: 'Title and due date are required' });
    }

    try {
      const result = await pool.query(
        'INSERT INTO assignments (title, description, due_date, onedrive_link) VALUES ($1, $2, $3, $4) RETURNING *',
        [title, description || '', due_date, onedrive_link || '']
      );

      console.log('✅ Assignment created successfully:', result.rows[0]);
      res.json(result.rows[0]);
    } catch (insertErr) {
      console.log('⚠️ First insert failed, trying with created_by column...');
      
      const result = await pool.query(
        'INSERT INTO assignments (title, description, due_date, onedrive_link, created_by) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [title, description || '', due_date, onedrive_link || '', req.user.id]
      );

      console.log('✅ Assignment created successfully with created_by:', result.rows[0]);
      res.json(result.rows[0]);
    }

  } catch (err) {
    console.error('❌ Create assignment error:', err);
    console.error('Full error details:', err.stack);
    res.status(500).json({ 
      msg: 'Server error while creating assignment',
      error: err.message,
      detail: err.detail || 'No additional details'
    });
  }
});

router.post('/submit', auth, async (req, res) => {
  try {
    const { assignment_id, group_id, github_link, demo_link } = req.body;

    console.log('📤 Submit assignment request:', { assignment_id, group_id, github_link, demo_link, user: req.user.id });

    if (!assignment_id || !group_id || !github_link || !demo_link) {
      return res.status(400).json({ 
        msg: 'All fields are required' 
      });
    }

    try {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS submissions (
          id SERIAL PRIMARY KEY,
          assignment_id INTEGER REFERENCES assignments(id) ON DELETE CASCADE,
          group_id INTEGER REFERENCES groups(id) ON DELETE CASCADE,
          github_link TEXT NOT NULL,
          demo_link TEXT NOT NULL,
          submitted_by INTEGER REFERENCES users(id),
          submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);
    } catch (createErr) {
      console.log('Submissions table already exists or error:', createErr.message);
    }

    // Insert submission
    const result = await pool.query(
      'INSERT INTO submissions (assignment_id, group_id, github_link, demo_link, submitted_by) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [assignment_id, group_id, github_link, demo_link, req.user.id]
    );

    console.log('✅ Submission successful:', result.rows[0]);
    res.json({ 
      msg: 'Assignment submitted successfully!',
      submission: result.rows[0]
    });
  } catch (err) {
    console.error('❌ Submit assignment error:', err);
    console.error('Error details:', err.stack);
    res.status(500).json({ 
      msg: 'Server error while submitting assignment',
      error: err.message 
    });
  }
});

router.get('/:id/submissions', auth, async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT s.*, g.name as group_name, u.name as submitted_by_name 
       FROM submissions s
       LEFT JOIN groups g ON s.group_id = g.id
       LEFT JOIN users u ON s.submitted_by = u.id
       WHERE s.assignment_id = $1
       ORDER BY s.submitted_at DESC`,
      [id]
    );

    res.json(result.rows);
  } catch (err) {
    console.error('Get submissions error:', err.message);
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

module.exports = router;
