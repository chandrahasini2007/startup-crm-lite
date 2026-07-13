import mongoose from 'mongoose';

const { Schema } = mongoose;

/**
 * Lead Schema definition representing individual business prospects/leads.
 */
const leadSchema = new Schema(
  {
    /**
     * The full name of the prospect/lead contact.
     * Must be a string between 2 and 100 characters long, trimmed.
     */
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters long'],
      maxlength: [100, 'Name cannot exceed 100 characters']
    },
    /**
     * The name of the company/organization the lead is associated with.
     * Trimmed string.
     */
    company: {
      type: String,
      required: [true, 'Company is required'],
      trim: true
    },
    /**
     * The contact email address of the lead.
     * Trimmed and validated to match proper email structure.
     */
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      validate: {
        validator: function (v) {
          return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(v);
        },
        message: props => `${props.value} is not a valid email address!`
      }
    },
    /**
     * The contact phone number of the lead.
     * Optional trimmed string.
     */
    phone: {
      type: String,
      trim: true
    },
    /**
     * The status of the lead in the sales pipeline.
     * Must match exactly one of the designated status options.
     */
    status: {
      type: String,
      enum: {
        values: ['New', 'Contacted', 'Meeting Scheduled', 'Proposal Sent', 'Won', 'Lost'],
        message: "Status must be one of: 'New', 'Contacted', 'Meeting Scheduled', 'Proposal Sent', 'Won', 'Lost'"
      },
      default: 'New'
    },
    /**
     * The channel/source from which the lead was acquired.
     * Must match exactly one of the designated source options.
     */
    source: {
      type: String,
      enum: {
        values: ['Website', 'Referral', 'LinkedIn', 'Cold Call', 'Email Campaign', 'Other'],
        message: "Source must be one of: 'Website', 'Referral', 'LinkedIn', 'Cold Call', 'Email Campaign', 'Other'"
      },
      default: 'Website'
    },
    /**
     * Additional notes, commentary, or history regarding the lead.
     * String up to 1000 characters.
     */
    notes: {
      type: String,
      maxlength: [1000, 'Notes cannot exceed 1000 characters']
    },
    /**
     * Reference to the User account (CRM operator) that owns this lead.
     * Mandatory relation pointing to the 'User' model.
     */
    owner: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Owner (User ID) is required']
    }
  },
  {
    // Auto-generates createdAt and updatedAt timestamp fields
    timestamps: true,
    // Enable virtual fields to be included when converting documents to JSON or objects
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Indexes
// Compound index on owner and status for fast filters and search queries in sales pipeline views.
leadSchema.index({ owner: 1, status: 1 });

// Single-field index on email for quick validation, searching, and lookup of leads.
leadSchema.index({ email: 1 });

// Optimizes paging queries and chronological statistics/reports
leadSchema.index({ owner: 1, createdAt: -1 });

// Optimizes dashboard statistics source-group calculations
leadSchema.index({ owner: 1, source: 1 });

// Optimizes autocomplete and quick-search queries
leadSchema.index({ owner: 1, name: 1, company: 1, email: 1 });

/**
 * Virtual field mapping that computes the age of the lead.
 * Calculates the total elapsed days since the lead was created.
 */
leadSchema.virtual('age').get(function () {
  if (!this.createdAt) {
    return 0;
  }
  const diffInMs = Date.now() - this.createdAt.getTime();
  const diffInDays = diffInMs / (1000 * 60 * 60 * 24);
  return Math.floor(diffInDays);
});

const Lead = mongoose.model('Lead', leadSchema);

export { Lead, leadSchema };
