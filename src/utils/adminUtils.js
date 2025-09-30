// Utility functions for admin role management

/**
 * Check if a user has admin privileges
 * @param {Object} user - The user object from Appwrite
 * @returns {boolean} - True if user is admin, false otherwise
 */
export const isUserAdmin = (user) => {
  if (!user || !user.labels) {
    return false;
  }
  return user.labels.includes('admin');
};

/**
 * Check if a user has a specific label
 * @param {Object} user - The user object from Appwrite
 * @param {string} label - The label to check for
 * @returns {boolean} - True if user has the label, false otherwise
 */
export const hasUserLabel = (user, label) => {
  if (!user || !user.labels) {
    return false;
  }
  return user.labels.includes(label);
};

/**
 * Get all user labels
 * @param {Object} user - The user object from Appwrite
 * @returns {Array} - Array of user labels
 */
export const getUserLabels = (user) => {
  if (!user || !user.labels) {
    return [];
  }
  return user.labels;
};

/**
 * Check if user has any of the specified labels
 * @param {Object} user - The user object from Appwrite
 * @param {Array} labels - Array of labels to check for
 * @returns {boolean} - True if user has any of the labels, false otherwise
 */
export const hasAnyLabel = (user, labels) => {
  if (!user || !user.labels || !Array.isArray(labels)) {
    return false;
  }
  return labels.some(label => user.labels.includes(label));
};

/**
 * Check if user has all of the specified labels
 * @param {Object} user - The user object from Appwrite
 * @param {Array} labels - Array of labels to check for
 * @returns {boolean} - True if user has all of the labels, false otherwise
 */
export const hasAllLabels = (user, labels) => {
  if (!user || !user.labels || !Array.isArray(labels)) {
    return false;
  }
  return labels.every(label => user.labels.includes(label));
};

export default {
  isUserAdmin,
  hasUserLabel,
  getUserLabels,
  hasAnyLabel,
  hasAllLabels
};
