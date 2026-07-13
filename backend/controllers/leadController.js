import { Lead } from '../models/Lead.js';

/**
 * Helper to log operations in development environment.
 * 
 * @param {string} message - Message to log.
 * @param {any} [data] - Optional metadata.
 */
const devLog = (message, data) => {
  if (process.env.NODE_ENV === 'development') {
    if (data) {
      console.log(`[LeadController] ${message}`, data);
    } else {
      console.log(`[LeadController] ${message}`);
    }
  }
};

/**
 * Get all leads for the currently authenticated user (paginated, sorted, and filtered).
 *
 * @param {import('express').Request} req - Express request object.
 * @param {import('express').Response} res - Express response object.
 * @param {import('express').NextFunction} next - Express next middleware.
 * 
 * Inputs (query parameters):
 *  - page (default 1): Page number
 *  - limit (default 20): Number of leads per page
 *  - sortBy (default 'createdAt'): Field to sort by
 *  - sortOrder (default 'desc'): Sort order ('asc' or 'desc')
 *  - status (optional): Filter by status
 *  - search (optional): Case-insensitive search on name, company, email
 *  - source (optional): Filter by source
 *  - dateFrom (optional): ISO date string, filter createdAt >= dateFrom
 *  - dateTo (optional): ISO date string, filter createdAt <= dateTo
 * 
 * Outputs:
 *  - JSON object containing success status, count of retrieved leads, pagination metadata, and list of leads.
 * Side Effects:
 *  - Queries the MongoDB leads collection.
 */
export const getLeads = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 20,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      status,
      search,
      source,
      dateFrom,
      dateTo
    } = req.query;

    devLog('getLeads called with query:', req.query);

    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 20;

    // Filter always scoped to the authenticated owner
    const filter = { owner: req.user._id };

    // Dynamic filtering
    if (status && status !== 'All') {
      filter.status = status;
    }

    if (source && source !== 'All') {
      filter.source = source;
    }

    if (search) {
      const searchRegex = { $regex: search, $options: 'i' };
      filter.$or = [
        { name: searchRegex },
        { company: searchRegex },
        { email: searchRegex }
      ];
    }

    if (dateFrom || dateTo) {
      filter.createdAt = {};
      if (dateFrom) {
        filter.createdAt.$gte = new Date(dateFrom);
      }
      if (dateTo) {
        filter.createdAt.$lte = new Date(dateTo);
      }
    }

    const sort = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };

    const [leads, totalLeads] = await Promise.all([
      Lead.find(filter)
        .sort(sort)
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum),
      Lead.countDocuments(filter)
    ]);

    const pages = Math.ceil(totalLeads / limitNum) || 1;

    devLog(`Found ${leads.length} leads (Total: ${totalLeads})`);

    return res.status(200).json({
      success: true,
      count: leads.length,
      pagination: {
        total: totalLeads,
        page: pageNum,
        limit: limitNum,
        pages,
        hasNext: pageNum < pages,
        hasPrev: pageNum > 1
      },
      leads
    });
  } catch (error) {
    devLog('Error in getLeads:', error.message);
    next(error);
  }
};

/**
 * Autocomplete quick search endpoint.
 *
 * @param {import('express').Request} req - Express request object.
 * @param {import('express').Response} res - Express response object.
 * @param {import('express').NextFunction} next - Express next middleware.
 * 
 * Inputs (query parameters):
 *  - q (required): The search string
 *  - limit (default 5): Max search results
 * 
 * Outputs:
 *  - JSON object containing the matching leads (limited to _id, name, company, email, status).
 * Side Effects:
 *  - Queries the MongoDB leads collection.
 */
export const searchLeads = async (req, res, next) => {
  try {
    const { q, limit = 5 } = req.query;
    devLog(`searchLeads called with q: "${q}", limit: ${limit}`);

    if (!q) {
      return res.status(200).json({
        success: true,
        leads: []
      });
    }

    const limitNum = parseInt(limit, 10) || 5;
    const searchRegex = { $regex: q, $options: 'i' };

    const leads = await Lead.find({
      owner: req.user._id,
      $or: [
        { name: searchRegex },
        { company: searchRegex },
        { email: searchRegex }
      ]
    })
      .select('_id name company email status')
      .limit(limitNum);

    return res.status(200).json({
      success: true,
      leads
    });
  } catch (error) {
    devLog('Error in searchLeads:', error.message);
    next(error);
  }
};

/**
 * Create a new lead for the authenticated user.
 *
 * @param {import('express').Request} req - Express request object.
 * @param {import('express').Response} res - Express response object.
 * @param {import('express').NextFunction} next - Express next middleware.
 * 
 * Inputs:
 *  - req.body: Lead details (name, company, email, phone, status, source, notes, etc.)
 * Outputs:
 *  - JSON object containing success status, message, and the newly created lead object.
 * Side Effects:
 *  - Inserts a new lead document into MongoDB.
 */
export const createLead = async (req, res, next) => {
  try {
    devLog('createLead called with body:', req.body);

    const newLead = await Lead.create({
      ...req.body,
      owner: req.user._id
    });

    devLog('Lead created successfully with ID:', newLead._id);

    return res.status(201).json({
      success: true,
      message: 'Lead created successfully',
      lead: newLead
    });
  } catch (error) {
    devLog('Error in createLead:', error.message);
    next(error);
  }
};

/**
 * Get a single lead by ID, ensuring owner isolation.
 *
 * @param {import('express').Request} req - Express request object.
 * @param {import('express').Response} res - Express response object.
 * @param {import('express').NextFunction} next - Express next middleware.
 * 
 * Inputs:
 *  - req.params.id: MongoDB ObjectId of the lead.
 * Outputs:
 *  - JSON object containing success status and the requested lead object.
 * Side Effects:
 *  - Queries MongoDB leads collection.
 */
export const getLeadById = async (req, res, next) => {
  try {
    devLog(`getLeadById called for ID: ${req.params.id}`);

    const lead = await Lead.findOne({
      _id: req.params.id,
      owner: req.user._id
    });

    if (!lead) {
      devLog(`Lead with ID: ${req.params.id} not found or access denied`);
      return res.status(404).json({
        success: false,
        message: 'Lead not found'
      });
    }

    return res.status(200).json({
      success: true,
      lead
    });
  } catch (error) {
    devLog(`Error in getLeadById: ${error.message}`);
    next(error);
  }
};

/**
 * Update an existing lead, ensuring owner isolation.
 *
 * @param {import('express').Request} req - Express request object.
 * @param {import('express').Response} res - Express response object.
 * @param {import('express').NextFunction} next - Express next middleware.
 * 
 * Inputs:
 *  - req.params.id: MongoDB ObjectId of the lead.
 *  - req.body: Lead fields to update.
 * Outputs:
 *  - JSON object containing success status, update message, and the updated lead object.
 * Side Effects:
 *  - Modifies a lead document in MongoDB.
 */
export const updateLead = async (req, res, next) => {
  try {
    devLog(`updateLead called for ID: ${req.params.id} with body:`, req.body);

    const updateData = { ...req.body };
    delete updateData.owner; // Guarantee owner field is not allowed to change

    const updatedLead = await Lead.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedLead) {
      devLog(`Lead not found or ownership check failed for update: ${req.params.id}`);
      return res.status(404).json({
        success: false,
        message: 'Lead not found'
      });
    }

    devLog('Lead updated successfully');

    return res.status(200).json({
      success: true,
      message: 'Lead updated successfully',
      lead: updatedLead
    });
  } catch (error) {
    devLog(`Error in updateLead: ${error.message}`);
    next(error);
  }
};

/**
 * Partially update status of a lead, ensuring owner isolation.
 *
 * @param {import('express').Request} req - Express request object.
 * @param {import('express').Response} res - Express response object.
 * @param {import('express').NextFunction} next - Express next middleware.
 * 
 * Inputs:
 *  - req.params.id: MongoDB ObjectId of the lead.
 *  - req.body.status: New status string value.
 * Outputs:
 *  - JSON object containing success status and the updated lead object.
 * Side Effects:
 *  - Modifies status of a lead document in MongoDB.
 */
export const updateLeadStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    devLog(`updateLeadStatus called for ID: ${req.params.id} with status: ${status}`);

    const VALID_STATUSES = ['New', 'Contacted', 'Meeting Scheduled', 'Proposal Sent', 'Won', 'Lost'];
    if (!VALID_STATUSES.includes(status)) {
      devLog(`Invalid status value provided: ${status}`);
      return res.status(400).json({
        success: false,
        message: `Status must be one of: ${VALID_STATUSES.join(', ')}`
      });
    }

    const updatedLead = await Lead.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      { status },
      { new: true, runValidators: true }
    );

    if (!updatedLead) {
      devLog(`Lead not found or ownership check failed for status update: ${req.params.id}`);
      return res.status(404).json({
        success: false,
        message: 'Lead not found'
      });
    }

    devLog('Lead status updated successfully');

    return res.status(200).json({
      success: true,
      message: 'Lead status updated successfully',
      lead: updatedLead
    });
  } catch (error) {
    devLog(`Error in updateLeadStatus: ${error.message}`);
    next(error);
  }
};

/**
 * Delete a lead by ID, ensuring owner isolation.
 *
 * @param {import('express').Request} req - Express request object.
 * @param {import('express').Response} res - Express response object.
 * @param {import('express').NextFunction} next - Express next middleware.
 * 
 * Inputs:
 *  - req.params.id: MongoDB ObjectId of the lead.
 * Outputs:
 *  - JSON object containing success status and a success message.
 * Side Effects:
 *  - Deletes a lead document from MongoDB.
 */
export const deleteLead = async (req, res, next) => {
  try {
    devLog(`deleteLead called for ID: ${req.params.id}`);

    const lead = await Lead.findOne({
      _id: req.params.id,
      owner: req.user._id
    });

    if (!lead) {
      devLog(`Lead not found or ownership check failed for delete: ${req.params.id}`);
      return res.status(404).json({
        success: false,
        message: 'Lead not found'
      });
    }

    await lead.deleteOne();
    devLog('Lead deleted successfully');

    return res.status(200).json({
      success: true,
      message: 'Lead deleted successfully'
    });
  } catch (error) {
    devLog(`Error in deleteLead: ${error.message}`);
    next(error);
  }
};

/**
 * Fetch aggregation statistics for all leads of the authenticated user in a single database query.
 * Matches by owner and uses `$facet` to compute total counts, status and source distributions,
 * and current vs. previous calendar month metrics.
 *
 * @param {import('express').Request} req - Express request object.
 * @param {import('express').Response} res - Express response object.
 * @param {import('express').NextFunction} next - Express next middleware.
 * 
 * Outputs:
 *  - JSON object containing the dashboard statistics object.
 * Side Effects:
 *  - Runs aggregate pipeline queries on MongoDB leads collection.
 */
export const getLeadStats = async (req, res, next) => {
  try {
    devLog('getLeadStats called');

    const now = new Date();
    const startOfThisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

    const result = await Lead.aggregate([
      { $match: { owner: req.user._id } },
      {
        $facet: {
          totalLeads: [
            { $count: 'count' }
          ],
          statusCounts: [
            { $group: { _id: '$status', count: { $sum: 1 } } }
          ],
          sourceCounts: [
            { $group: { _id: '$source', count: { $sum: 1 } } }
          ],
          thisMonthLeads: [
            { $match: { createdAt: { $gte: startOfThisMonth } } },
            { $count: 'count' }
          ],
          lastMonthLeads: [
            { $match: { createdAt: { $gte: startOfLastMonth, $lt: startOfThisMonth } } },
            { $count: 'count' }
          ]
        }
      }
    ]);

    const facetData = result[0] || {};

    const totalLeads = facetData.totalLeads?.[0]?.count || 0;
    const thisMonthLeads = facetData.thisMonthLeads?.[0]?.count || 0;
    const lastMonthLeads = facetData.lastMonthLeads?.[0]?.count || 0;

    // Initialize status breakdown with zero fallback values
    const statusBreakdown = {
      New: 0,
      Contacted: 0,
      'Meeting Scheduled': 0,
      'Proposal Sent': 0,
      Won: 0,
      Lost: 0
    };
    facetData.statusCounts?.forEach((item) => {
      if (item._id && statusBreakdown[item._id] !== undefined) {
        statusBreakdown[item._id] = item.count;
      }
    });

    // Initialize source breakdown with zero fallback values
    const sourceBreakdown = {
      Website: 0,
      Referral: 0,
      LinkedIn: 0,
      'Cold Call': 0,
      'Email Campaign': 0,
      Other: 0
    };
    facetData.sourceCounts?.forEach((item) => {
      if (item._id && sourceBreakdown[item._id] !== undefined) {
        sourceBreakdown[item._id] = item.count;
      }
    });

    const wonLeads = statusBreakdown.Won || 0;
    
    // Handle division by zero when totalLeads is 0
    const conversionRate = totalLeads > 0
      ? Number(((wonLeads / totalLeads) * 100).toFixed(1))
      : 0.0;

    // Handle division by zero when lastMonthLeads is 0
    const growthRate = lastMonthLeads > 0
      ? Number((((thisMonthLeads - lastMonthLeads) / lastMonthLeads) * 100).toFixed(1))
      : 0.0;

    const statsSummary = {
      totalLeads,
      statusBreakdown,
      conversionRate,
      sourceBreakdown,
      thisMonthLeads,
      lastMonthLeads,
      growthRate
    };

    devLog('Computed lead stats:', statsSummary);

    return res.status(200).json({
      success: true,
      stats: statsSummary
    });
  } catch (error) {
    devLog(`Error in getLeadStats: ${error.message}`);
    next(error);
  }
};

/**
 * Fetch monthly lead aggregation trends for the last 6 calendar months.
 *
 * @param {import('express').Request} req - Express request object.
 * @param {import('express').Response} res - Express response object.
 * @param {import('express').NextFunction} next - Express next middleware.
 * 
 * Outputs:
 *  - JSON array of objects detailing chronological monthly lead stats.
 * Side Effects:
 *  - Runs aggregate pipeline queries on MongoDB leads collection.
 */
export const getMonthlyStats = async (req, res, next) => {
  try {
    devLog('getMonthlyStats called');

    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const months = [];
    const now = new Date();

    // Generate chronological monthly buckets (oldest to newest)
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      months.push({
        year: d.getFullYear(),
        monthNum: d.getMonth() + 1, // MongoDB uses 1-indexed months
        monthLabel: `${monthNames[d.getMonth()]} ${d.getFullYear()}`,
        total: 0,
        won: 0,
        lost: 0
      });
    }

    const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);
    sixMonthsAgo.setHours(0, 0, 0, 0);

    const results = await Lead.aggregate([
      {
        $match: {
          owner: req.user._id,
          createdAt: { $gte: sixMonthsAgo }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          total: { $sum: 1 },
          won: {
            $sum: {
              $cond: [{ $eq: ['$status', 'Won'] }, 1, 0]
            }
          },
          lost: {
            $sum: {
              $cond: [{ $eq: ['$status', 'Lost'] }, 1, 0]
            }
          }
        }
      }
    ]);

    // Merge database aggregation results with chronological buckets
    results.forEach((res) => {
      const match = months.find((m) => m.year === res._id.year && m.monthNum === res._id.month);
      if (match) {
        match.total = res.total;
        match.won = res.won;
        match.lost = res.lost;
      }
    });

    const formattedStats = months.map(({ monthLabel, total, won, lost }) => {
      // Calculate conversionRate with division-by-zero validation
      const conversionRate = total > 0
        ? Number(((won / total) * 100).toFixed(1))
        : 0.0;

      return {
        month: monthLabel,
        total,
        won,
        lost,
        conversionRate
      };
    });

    devLog('Monthly stats results:', formattedStats);

    return res.status(200).json({
      success: true,
      data: formattedStats
    });
  } catch (error) {
    devLog(`Error in getMonthlyStats: ${error.message}`);
    next(error);
  }
};
