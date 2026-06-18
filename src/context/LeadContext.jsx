/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from 'react';

/**
 * TypeScript-style Lead Type Definition:
 * 
 * type Lead = {
 *   id: string;
 *   name: string;
 *   company: string;
 *   email: string;
 *   phone: string;
 *   status: 'New' | 'Contacted' | 'Meeting Scheduled' | 'Proposal Sent' | 'Won' | 'Lost';
 *   source: 'Website' | 'Referral' | 'LinkedIn' | 'Cold Call' | 'Email Campaign' | 'Other';
 *   createdAt: string; // ISO date string
 *   date: string;      // YYYY-MM-DD date string (kept for backward compatibility with rendering components)
 * }
 */

/**
 * Initial seed leads for demonstration and fallback purposes.
 * @type {Array<Object>}
 */
const SEED_LEADS = [
  // ── January 2026 ────────────────────────────────────────────────
  {
    id: '1', name: 'Riya Sharma', company: 'InnovateTech', email: 'riya@innovatetech.in',
    phone: '+91 9812345678', status: 'Won', source: 'LinkedIn', value: 85000, owner: 'Sarah',
    createdAt: '2026-01-05T09:00:00.000Z', date: '2026-01-05',
    wonAt: '2026-01-22T12:00:00.000Z',
  },
  {
    id: '2', name: 'Arjun Mehta', company: 'DataFlow Systems', email: 'arjun@dataflow.io',
    phone: '+91 9823456789', status: 'Won', source: 'Referral', value: 120000, owner: 'Alex',
    createdAt: '2026-01-08T10:30:00.000Z', date: '2026-01-08',
    wonAt: '2026-01-28T15:00:00.000Z',
  },
  {
    id: '3', name: 'Priya Nair', company: 'CloudScale AI', email: 'priya@cloudscale.ai',
    phone: '+91 9834567890', status: 'Lost', source: 'Cold Call', value: 45000, owner: 'David',
    createdAt: '2026-01-10T14:15:00.000Z', date: '2026-01-10',
  },
  {
    id: '4', name: 'Vikram Singh', company: 'FinEdge', email: 'vikram@finedge.com',
    phone: '+91 9845678901', status: 'Contacted', source: 'Website', value: 60000, owner: 'Sarah',
    createdAt: '2026-01-14T11:00:00.000Z', date: '2026-01-14',
  },
  {
    id: '5', name: 'Ananya Joshi', company: 'GreenTech Labs', email: 'ananya@greentech.in',
    phone: '+91 9856789012', status: 'New', source: 'Instagram', value: 30000, owner: 'Alex',
    createdAt: '2026-01-18T16:45:00.000Z', date: '2026-01-18',
  },
  // ── February 2026 ───────────────────────────────────────────────
  {
    id: '6', name: 'Rahul Gupta', company: 'UrbanLogix', email: 'rahul@urbanlogix.com',
    phone: '+91 9867890123', status: 'Won', source: 'Referral', value: 95000, owner: 'Sarah',
    createdAt: '2026-02-03T13:20:00.000Z', date: '2026-02-03',
    wonAt: '2026-02-20T12:00:00.000Z',
  },
  {
    id: '7', name: 'Meera Pillai', company: 'Quantum Retail', email: 'meera@quantumretail.com',
    phone: '+91 9878901234', status: 'Proposal Sent', source: 'LinkedIn', value: 75000, owner: 'David',
    createdAt: '2026-02-07T09:15:00.000Z', date: '2026-02-07',
  },
  {
    id: '8', name: 'Kiran Reddy', company: 'NovaPay', email: 'kiran@novapay.com',
    phone: '+91 9889012345', status: 'Won', source: 'Website', value: 140000, owner: 'Alex',
    createdAt: '2026-02-10T15:30:00.000Z', date: '2026-02-10',
    wonAt: '2026-02-25T10:00:00.000Z',
  },
  {
    id: '9', name: 'Sunita Rao', company: 'ByteWave', email: 'sunita@bytewave.in',
    phone: '+91 9890123456', status: 'Lost', source: 'Ads', value: 35000, owner: 'Sarah',
    createdAt: '2026-02-14T11:45:00.000Z', date: '2026-02-14',
  },
  {
    id: '10', name: 'Deepak Kumar', company: 'SkyLink', email: 'deepak@skylink.co',
    phone: '+91 9801234567', status: 'Meeting Scheduled', source: 'Cold Email', value: 55000, owner: 'David',
    createdAt: '2026-02-20T14:00:00.000Z', date: '2026-02-20',
  },
  // ── March 2026 ──────────────────────────────────────────────────
  {
    id: '11', name: 'Pooja Iyer', company: 'FutureSoft', email: 'pooja@futuresoft.in',
    phone: '+91 9812340001', status: 'Won', source: 'LinkedIn', value: 110000, owner: 'Sarah',
    createdAt: '2026-03-02T09:00:00.000Z', date: '2026-03-02',
    wonAt: '2026-03-18T12:00:00.000Z',
  },
  {
    id: '12', name: 'Aditya Verma', company: 'CodeCraft', email: 'aditya@codecraft.io',
    phone: '+91 9823450002', status: 'Contacted', source: 'Referral', value: 45000, owner: 'Alex',
    createdAt: '2026-03-06T10:30:00.000Z', date: '2026-03-06',
  },
  {
    id: '13', name: 'Neha Jain', company: 'PixelForge', email: 'neha@pixelforge.in',
    phone: '+91 9834560003', status: 'Lost', source: 'Website', value: 28000, owner: 'David',
    createdAt: '2026-03-10T14:15:00.000Z', date: '2026-03-10',
  },
  {
    id: '14', name: 'Amit Bhatia', company: 'TechMorph', email: 'amit@techmorph.com',
    phone: '+91 9845670004', status: 'Won', source: 'Ads', value: 75000, owner: 'Sarah',
    createdAt: '2026-03-14T11:00:00.000Z', date: '2026-03-14',
    wonAt: '2026-03-28T16:00:00.000Z',
  },
  {
    id: '15', name: 'Kavitha Menon', company: 'AlphaGrid', email: 'kavitha@alphagrid.io',
    phone: '+91 9856780005', status: 'New', source: 'Instagram', value: 32000, owner: 'Alex',
    createdAt: '2026-03-19T16:45:00.000Z', date: '2026-03-19',
  },
  {
    id: '16', name: 'Sanjay Dubey', company: 'NetPulse', email: 'sanjay@netpulse.in',
    phone: '+91 9867890006', status: 'Proposal Sent', source: 'Cold Email', value: 62000, owner: 'David',
    createdAt: '2026-03-24T13:00:00.000Z', date: '2026-03-24',
  },
  // ── April 2026 ──────────────────────────────────────────────────
  {
    id: '17', name: 'Divya Krishnan', company: 'SkyVault', email: 'divya@skyvault.co',
    phone: '+91 9878900007', status: 'Won', source: 'Referral', value: 145000, owner: 'Alex',
    createdAt: '2026-04-02T09:00:00.000Z', date: '2026-04-02',
    wonAt: '2026-04-20T11:00:00.000Z',
  },
  {
    id: '18', name: 'Rohan Kapoor', company: 'Momentum Labs', email: 'rohan@momentumlabs.in',
    phone: '+91 9889010008', status: 'Contacted', source: 'LinkedIn', value: 55000, owner: 'Sarah',
    createdAt: '2026-04-07T10:30:00.000Z', date: '2026-04-07',
  },
  {
    id: '19', name: 'Swati Agarwal', company: 'Zephyr Inc', email: 'swati@zephyrinc.com',
    phone: '+91 9890120009', status: 'Meeting Scheduled', source: 'Website', value: 48000, owner: 'David',
    createdAt: '2026-04-12T14:15:00.000Z', date: '2026-04-12',
  },
  {
    id: '20', name: 'Nikhil Pandey', company: 'ClearSky', email: 'nikhil@clearsky.io',
    phone: '+91 9801230010', status: 'Lost', source: 'Ads', value: 22000, owner: 'Alex',
    createdAt: '2026-04-16T11:00:00.000Z', date: '2026-04-16',
  },
  {
    id: '21', name: 'Anjali Desai', company: 'PrimeCode', email: 'anjali@primecode.in',
    phone: '+91 9812340011', status: 'Won', source: 'Cold Email', value: 98000, owner: 'Sarah',
    createdAt: '2026-04-20T16:45:00.000Z', date: '2026-04-20',
    wonAt: '2026-05-05T12:00:00.000Z',
  },
  // ── May 2026 ────────────────────────────────────────────────────
  {
    id: '22', name: 'Harish Nanda', company: 'GridCore', email: 'harish@gridcore.io',
    phone: '+91 9823450012', status: 'Won', source: 'Referral', value: 130000, owner: 'Alex',
    createdAt: '2026-05-03T09:00:00.000Z', date: '2026-05-03',
    wonAt: '2026-05-22T10:00:00.000Z',
  },
  {
    id: '23', name: 'Pallavi Sinha', company: 'NexGen', email: 'pallavi@nexgen.com',
    phone: '+91 9834560013', status: 'Contacted', source: 'Instagram', value: 40000, owner: 'David',
    createdAt: '2026-05-07T10:30:00.000Z', date: '2026-05-07',
  },
  {
    id: '24', name: 'Suresh Pillai', company: 'LogiX', email: 'suresh@logix.in',
    phone: '+91 9845670014', status: 'Proposal Sent', source: 'LinkedIn', value: 72000, owner: 'Sarah',
    createdAt: '2026-05-11T14:00:00.000Z', date: '2026-05-11',
  },
  {
    id: '25', name: 'Geeta Rani', company: 'BluePeak', email: 'geeta@bluepeak.co',
    phone: '+91 9856780015', status: 'Lost', source: 'Website', value: 27000, owner: 'Alex',
    createdAt: '2026-05-15T11:00:00.000Z', date: '2026-05-15',
  },
  {
    id: '26', name: 'Tarun Shah', company: 'SpeedSync', email: 'tarun@speedsync.io',
    phone: '+91 9867890016', status: 'Won', source: 'Ads', value: 88000, owner: 'David',
    createdAt: '2026-05-19T16:45:00.000Z', date: '2026-05-19',
    wonAt: '2026-06-03T09:00:00.000Z',
  },
  // ── June 2026 ───────────────────────────────────────────────────
  {
    id: '27', name: 'Nisha Tiwari', company: 'BrightMinds', email: 'nisha@brightminds.in',
    phone: '+91 9878900017', status: 'New', source: 'Referral', value: 55000, owner: 'Sarah',
    createdAt: '2026-06-02T09:00:00.000Z', date: '2026-06-02',
  },
  {
    id: '28', name: 'Prakash Nair', company: 'OmniSoft', email: 'prakash@omnisoft.com',
    phone: '+91 9889010018', status: 'Meeting Scheduled', source: 'LinkedIn', value: 67000, owner: 'Alex',
    createdAt: '2026-06-05T10:30:00.000Z', date: '2026-06-05',
  },
  {
    id: '29', name: 'Sneha Kulkarni', company: 'EduPrime', email: 'sneha@eduprime.co',
    phone: '+91 9890120019', status: 'Contacted', source: 'Cold Email', value: 38000, owner: 'David',
    createdAt: '2026-06-09T14:15:00.000Z', date: '2026-06-09',
  },
  {
    id: '30', name: 'Vinay Patel', company: 'TrueBase', email: 'vinay@truebase.io',
    phone: '+91 9801230020', status: 'Won', source: 'Website', value: 115000, owner: 'Sarah',
    createdAt: '2026-06-12T11:00:00.000Z', date: '2026-06-12',
    wonAt: '2026-06-17T14:00:00.000Z',
  },
];

const LOCAL_STORAGE_KEY = 'crm_leads';
const DATA_VERSION_KEY = 'crm_leads_version';
const CURRENT_VERSION = '2'; // bump this whenever SEED_LEADS changes

export const LeadContext = createContext(null);

/**
 * LeadProvider component that manages the lead lifecycle and exposes CRUD context.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - Child components to wrap.
 * @returns {React.ReactElement}
 */
export const LeadProvider = ({ children }) => {
  const [leads, setLeads] = useState(() => {
    try {
      const storedVersion = localStorage.getItem(DATA_VERSION_KEY);
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      // Reset to seed data if version mismatch (seed data was updated)
      if (storedVersion !== CURRENT_VERSION || !stored) {
        localStorage.setItem(DATA_VERSION_KEY, CURRENT_VERSION);
        return SEED_LEADS;
      }
      return JSON.parse(stored);
    } catch (error) {
      console.error('Failed to initialize leads from localStorage:', error);
      return SEED_LEADS;
    }
  });

  // Sync state with localStorage whenever leads list changes
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(leads));
    } catch (error) {
      console.error('Failed to save leads to localStorage:', error);
    }
  }, [leads]);

  /**
   * Adds a new lead to the pipeline. Automatically generates a unique ID,
   * a createdAt ISO date, and a compatible date string.
   *
   * @param {Omit<Lead, 'id' | 'createdAt' | 'date'>} leadData - The raw lead values from form.
   * @returns {void}
   */
  const addLead = (leadData) => {
    const isoString = new Date().toISOString();
    const newLead = {
      ...leadData,
      id: crypto.randomUUID(),
      createdAt: isoString,
      date: isoString.split('T')[0],
    };
    setLeads((prev) => [newLead, ...prev]);
  };

  /**
   * Updates an existing lead's properties.
   *
   * @param {string} id - The ID of the lead to update.
   * @param {Partial<Lead>} updatedData - The new lead properties.
   * @returns {void}
   */
  const updateLead = (id, updatedData) => {
    setLeads((prev) =>
      prev.map((lead) => (lead.id === id ? { ...lead, ...updatedData } : lead))
    );
  };

  /**
   * Deletes a lead from the pipeline by its ID.
   *
   * @param {string} id - The ID of the lead to remove.
   * @returns {void}
   */
  const deleteLead = (id) => {
    setLeads((prev) => prev.filter((lead) => lead.id !== id));
  };

  /**
   * Locates and retrieves a lead by its unique ID.
   *
   * @param {string} id - The ID of the lead.
   * @returns {Lead | undefined} The matching lead object, if found.
   */
  const getLeadById = (id) => {
    return leads.find((lead) => lead.id === id);
  };

  return (
    <LeadContext.Provider value={{ leads, addLead, updateLead, deleteLead, getLeadById }}>
      {children}
    </LeadContext.Provider>
  );
};

/**
 * Custom hook to consume the LeadContext.
 * Throws a descriptive error if used outside a LeadProvider.
 *
 * @returns {{
 *   leads: Array<Object>,
 *   addLead: (lead: Object) => void,
 *   updateLead: (id: string, lead: Object) => void,
 *   deleteLead: (id: string) => void,
 *   getLeadById: (id: string) => Object | undefined
 * }} Context consumer value.
 */
export const useLeads = () => {
  const context = useContext(LeadContext);
  if (!context) {
    throw new Error('useLeads must be used within a LeadProvider');
  }
  return context;
};
