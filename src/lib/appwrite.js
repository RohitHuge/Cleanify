import { Client, Account, ID } from 'appwrite';
import { PROJECT_ID, ENDPOINT } from '../config.js';

// Initialize Appwrite client
const client = new Client()
    .setEndpoint(ENDPOINT)
    .setProject(PROJECT_ID);

// Initialize Appwrite services
export const account = new Account(client);

// Authentication functions
export const authService = {
    // Create a new user account
    async createAccount(email, password, name) {
        try {
            const user = await account.create(ID.unique(), email, password, name);
            return user;
        } catch (error) {
            throw new Error(error.message || 'Failed to create account');
        }
    },

    // Login with email and password
    async login(email, password) {
        try {
            const session = await account.createEmailPasswordSession(email, password);
            return session;
        } catch (error) {
            throw new Error(error.message || 'Failed to login');
        }
    },

    // Get current user
    async getCurrentUser() {
        try {
            const user = await account.get();
            return user;
        } catch (error) {
            throw new Error(error.message || 'Failed to get current user');
        }
    },

    // Logout
    async logout() {
        try {
            await account.deleteSession('current');
        } catch (error) {
            throw new Error(error.message || 'Failed to logout');
        }
    },

    // Check if user is logged in
    async isLoggedIn() {
        try {
            await account.get();
            return true;
        } catch (error) {
            return false;
        }
    },

    // Update user profile
    async updateProfile(name, email) {
        try {
            const user = await account.updateName(name);
            return user;
        } catch (error) {
            throw new Error(error.message || 'Failed to update profile');
        }
    },

    // Delete account
    async deleteAccount() {
        try {
            await account.delete();
        } catch (error) {
            throw new Error(error.message || 'Failed to delete account');
        }
    }
};

export default client;
