/**
 * Job Routes - CRUD Operations
 * Handles all HTTP requests for job postings
 */

const express = require('express');
const router = express.Router();
const { pool } = require('../config/database');

/**
 * GET /api/jobs
 * Retrieve all job postings
 */
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM jobs ORDER BY created_at DESC'
    );
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Error fetching jobs:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching jobs', 
      error: error.message 
    });
  }
});

/**
 * GET /api/jobs/:id
 * Retrieve a single job posting by ID
 */
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query(
      'SELECT * FROM jobs WHERE id = ?',
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Job not found' 
      });
    }

    res.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Error fetching job:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching job', 
      error: error.message 
    });
  }
});

/**
 * POST /api/jobs
 * Create a new job posting
 */
router.post('/', async (req, res) => {
  try {
    const { title, company, location, description, requirements, salary, employment_type } = req.body;

    // Validate required fields
    if (!title || !company || !location || !description) {
      return res.status(400).json({ 
        success: false, 
        message: 'Missing required fields: title, company, location, description' 
      });
    }

    const [result] = await pool.query(
      `INSERT INTO jobs (title, company, location, description, requirements, salary, employment_type) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [title, company, location, description, requirements || null, salary || null, employment_type || null]
    );

    res.status(201).json({ 
      success: true, 
      message: 'Job created successfully', 
      data: { id: result.insertId } 
    });
  } catch (error) {
    console.error('Error creating job:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error creating job', 
      error: error.message 
    });
  }
});

/**
 * PUT /api/jobs/:id
 * Update an existing job posting
 */
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, company, location, description, requirements, salary, employment_type } = req.body;

    // Check if job exists
    const [existing] = await pool.query('SELECT * FROM jobs WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Job not found' 
      });
    }

    // Validate required fields
    if (!title || !company || !location || !description) {
      return res.status(400).json({ 
        success: false, 
        message: 'Missing required fields: title, company, location, description' 
      });
    }

    await pool.query(
      `UPDATE jobs 
       SET title = ?, company = ?, location = ?, description = ?, 
           requirements = ?, salary = ?, employment_type = ?
       WHERE id = ?`,
      [title, company, location, description, requirements || null, salary || null, employment_type || null, id]
    );

    res.json({ 
      success: true, 
      message: 'Job updated successfully' 
    });
  } catch (error) {
    console.error('Error updating job:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error updating job', 
      error: error.message 
    });
  }
});

/**
 * DELETE /api/jobs/:id
 * Delete a job posting
 */
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Check if job exists
    const [existing] = await pool.query('SELECT * FROM jobs WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Job not found' 
      });
    }

    await pool.query('DELETE FROM jobs WHERE id = ?', [id]);

    res.json({ 
      success: true, 
      message: 'Job deleted successfully' 
    });
  } catch (error) {
    console.error('Error deleting job:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error deleting job', 
      error: error.message 
    });
  }
});

module.exports = router;

