import express from 'express';
import { body } from 'express-validator';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  getLeads,
  createLead,
  getLeadById,
  updateLead,
  updateLeadStatus,
  deleteLead,
  getLeadStats,
  getMonthlyStats,
  searchLeads
} from '../controllers/leadController.js';

const router = express.Router();

// Apply protection middleware to all endpoints in this file
router.use(protect);

const VALID_STATUSES = ['New', 'Contacted', 'Meeting Scheduled', 'Proposal Sent', 'Won', 'Lost'];
const VALID_SOURCES = ['Website', 'Referral', 'LinkedIn', 'Cold Call', 'Email Campaign', 'Other'];

// Validation rules for creating a lead
const createLeadValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2 }).withMessage('Name must be at least 2 characters long'),
  body('company')
    .trim()
    .notEmpty().withMessage('Company is required'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email address'),
  body('status')
    .optional()
    .isIn(VALID_STATUSES).withMessage(`Status must be one of: ${VALID_STATUSES.join(', ')}`),
  body('source')
    .optional()
    .isIn(VALID_SOURCES).withMessage(`Source must be one of: ${VALID_SOURCES.join(', ')}`),
  body('notes')
    .optional()
    .isLength({ max: 1000 }).withMessage('Notes cannot exceed 1000 characters')
];

// Validation rules for updating a lead (fields are optional but validated if provided)
const updateLeadValidation = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2 }).withMessage('Name must be at least 2 characters long'),
  body('company')
    .optional()
    .trim()
    .notEmpty().withMessage('Company cannot be empty'),
  body('email')
    .optional()
    .trim()
    .isEmail().withMessage('Please provide a valid email address'),
  body('status')
    .optional()
    .isIn(VALID_STATUSES).withMessage(`Status must be one of: ${VALID_STATUSES.join(', ')}`),
  body('source')
    .optional()
    .isIn(VALID_SOURCES).withMessage(`Source must be one of: ${VALID_SOURCES.join(', ')}`),
  body('notes')
    .optional()
    .isLength({ max: 1000 }).withMessage('Notes cannot exceed 1000 characters')
];

// Validation rules for updating lead status only
const statusValidation = [
  body('status')
    .notEmpty().withMessage('Status is required')
    .isIn(VALID_STATUSES).withMessage(`Status must be one of: ${VALID_STATUSES.join(', ')}`)
];

// ── Base Leads CRUD ─────────────────────────────────────────────────────────
router.route('/')
  .get(getLeads)
  .post(validate(createLeadValidation), createLead);

// ── Leads Statistics & Analytics ───────────────────────────────────────────
// These must be defined before the ID parameter routes to prevent routing conflicts
router.get('/search', searchLeads);
router.get('/stats', getLeadStats);
router.get('/monthly-stats', getMonthlyStats);

// ── Lead CRUD by ID ────────────────────────────────────────────────────────
router.route('/:id')
  .get(getLeadById)
  .put(validate(updateLeadValidation), updateLead)
  .delete(deleteLead);

// ── Partial Status Update ──────────────────────────────────────────────────
router.patch('/:id/status', validate(statusValidation), updateLeadStatus);

export default router;
