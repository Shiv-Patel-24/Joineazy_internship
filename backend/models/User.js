class User {
  static async create(pool, { email, name, password, role }) {
    const result = await pool.query(
      'INSERT INTO users (email, name, password, role) VALUES ($1, $2, $3, $4) RETURNING *',
      [email, name, password, role]
    );
    return result.rows[0];
  }
  static async findByEmail(pool, email) {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0];
  }
}
module.exports = User;
