const pool = require('../config/db');

exports.createAssignment = async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ msg: 'Access denied. Admin only.' });
  }

  const { title, description, due_date, onedrive_link } = req.body;

  try {
    const newAssignment = await pool.query(
      'INSERT INTO assignments (title, description, due_date, onedrive_link, created_by) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [title, description, due_date, onedrive_link, req.user.id]
    );

    res.json(newAssignment.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.getAssignments = async (req, res) => {
  try {
    const assignments = await pool.query('SELECT * FROM assignments ORDER BY due_date DESC');
    res.json(assignments.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.submitAssignment = async (req, res) => {
  const { assignment_id, group_id, github_link, demo_link } = req.body;

  try {
    const newSubmission = await pool.query(
      'INSERT INTO submissions (assignment_id, group_id, github_link, demo_link, status) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [assignment_id, group_id, github_link, demo_link, 'submitted']
    );

    res.json(newSubmission.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.getSubmissions = async (req, res) => {
  const { assignment_id } = req.query;

  try {
    const submissions = await pool.query(
      'SELECT * FROM submissions WHERE assignment_id = $1',
      [assignment_id]
    );

    res.json(submissions.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server error' });
  }
};
