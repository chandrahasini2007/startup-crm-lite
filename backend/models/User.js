import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const { Schema } = mongoose;

/**
 * User Schema definition for authentication and access control.
 */
const userSchema = new Schema(
  {
    /**
     * The display name of the user.
     * Must be a string between 2 and 50 characters, trimmed.
     */
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters long'],
      maxlength: [50, 'Name cannot exceed 50 characters']
    },
    /**
     * Unique email address for login and notification purposes.
     * Trimmed, converted to lowercase, and verified with regex validation.
     */
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      validate: {
        validator: function (v) {
          return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(v);
        },
        message: props => `${props.value} is not a valid email address!`
      }
    },
    /**
     * The hashed password string.
     * Enforces a minimum length of 6 characters prior to hashing.
     */
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters long'],
      select: false // Never return password in queries by default — must use .select('+password')
    },
    /**
     * User roles defining level of permissions within the CRM.
     * Can either be 'admin' or 'user'. Defaults to 'user'.
     */
    role: {
      type: String,
      enum: {
        values: ['admin', 'user'],
        message: "Role must be either 'admin' or 'user'"
      },
      default: 'user'
    },
    /**
     * Flag indicating whether the user's account is active and allowed access.
     * Defaults to true.
     */
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    // Auto-generates createdAt and updatedAt timestamp fields
    timestamps: true
  }
);

/**
 * Pre-save middleware to hash the password with bcryptjs.
 * Only triggers if the password field is modified or newly set.
 */
userSchema.pre('save', async function () {
  const user = this;

  // Only hash the password if it has been modified (or is new)
  if (!user.isModified('password')) {
    return;
  }

  // Generate salt with 10 rounds and hash the password
  const salt = await bcrypt.genSalt(10);
  user.password = await bcrypt.hash(user.password, salt);
});

/**
 * Compares a plain text candidate password with the hashed password in database.
 * @param {string} candidatePassword - The plain text password to verify.
 * @returns {Promise<boolean>} Resolves to true if passwords match, false otherwise.
 */
userSchema.methods.comparePassword = async function (candidatePassword) {
  try {
    return await bcrypt.compare(candidatePassword, this.password);
  } catch (error) {
    return false;
  }
};

/**
 * Overrides the toJSON method to delete the password field before returning the object.
 * This guarantees the hashed password hash is not leaked in API responses.
 */
userSchema.methods.toJSON = function () {
  const user = this;
  const userObject = user.toObject();
  delete userObject.password;
  return userObject;
};

const User = mongoose.model('User', userSchema);

export { User, userSchema };
