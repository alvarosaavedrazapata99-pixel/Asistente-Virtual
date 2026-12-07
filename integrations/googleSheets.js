import { logger } from '../utils/logger.js';

/**
 * Google Sheets Integration
 *
 * Syncs leads to Google Sheets automatically
 * Uses Google Sheets API v4
 *
 * Setup:
 * 1. Create Google Cloud Project
 * 2. Enable Sheets API
 * 3. Create Service Account
 * 4. Download JSON key
 * 5. Set env vars: GOOGLE_SHEET_ID, GOOGLE_SHEET_TAB, GOOGLE_CREDENTIALS
 */

export class GoogleSheetsClient {
  constructor(config = {}) {
    this.sheetId = config.GOOGLE_SHEET_ID || process.env.GOOGLE_SHEET_ID;
    this.tabName = config.GOOGLE_SHEET_TAB || 'leads';
    this.credentials = config.GOOGLE_CREDENTIALS ?
      JSON.parse(config.GOOGLE_CREDENTIALS) :
      null;

    this.baseUrl = 'https://sheets.googleapis.com/v4/spreadsheets';
    this.accessToken = null;
    this.tokenExpiry = null;
  }

  /**
   * Authenticate with Google
   * Returns access token for API calls
   */
  async authenticate() {
    if (this.accessToken && new Date() < this.tokenExpiry) {
      return this.accessToken; // Token still valid
    }

    if (!this.credentials) {
      logger.warn('Google credentials not configured');
      return null;
    }

    try {
      const response = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_email: this.credentials.client_email,
          private_key: this.credentials.private_key,
          token_uri: this.credentials.token_uri,
          scope: 'https://www.googleapis.com/auth/spreadsheets',
        }),
      });

      if (!response.ok) throw new Error('Auth failed');

      const data = await response.json();
      this.accessToken = data.access_token;
      this.tokenExpiry = new Date(Date.now() + data.expires_in * 1000);

      return this.accessToken;
    } catch (error) {
      logger.error('Google auth error', error);
      return null;
    }
  }

  /**
   * Append lead row to sheet
   */
  async appendLead(lead) {
    if (!this.sheetId) {
      logger.warn('GOOGLE_SHEET_ID not configured');
      return false;
    }

    const token = await this.authenticate();
    if (!token) return false;

    try {
      const values = [
        [
          new Date().toISOString(),
          lead.email,
          lead.phone,
          lead.business,
          lead.source || 'web',
          'new', // status
        ],
      ];

      const response = await fetch(
        `${this.baseUrl}/${this.sheetId}/values/${this.tabName}!A:F:append?valueInputOption=USER_ENTERED`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ values }),
        }
      );

      if (!response.ok) throw new Error('Append failed');

      logger.info(`Lead agregado a Google Sheets: ${lead.email}`);
      return true;
    } catch (error) {
      logger.error('Google Sheets append error', error);
      return false;
    }
  }

  /**
   * Create headers row if sheet is empty
   */
  async initializeSheet() {
    if (!this.sheetId) return false;

    const token = await this.authenticate();
    if (!token) return false;

    try {
      const headers = [
        ['Timestamp', 'Email', 'Teléfono', 'Negocio', 'Fuente', 'Estado'],
      ];

      await fetch(
        `${this.baseUrl}/${this.sheetId}/values/${this.tabName}!A1:F1?valueInputOption=USER_ENTERED`,
        {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ values: headers }),
        }
      );

      logger.info('Google Sheets initialized');
      return true;
    } catch (error) {
      logger.error('Sheet initialization error', error);
      return false;
    }
  }

  /**
   * Update lead status
   */
  async updateLeadStatus(email, status) {
    // Búsqueda y actualización de fila
    // Implementar si es necesario
    logger.info(`Status update request: ${email} -> ${status}`);
  }
}

// Singleton instance
let sheetsClient = null;

export function getGoogleSheetsClient(config) {
  if (!sheetsClient) {
    sheetsClient = new GoogleSheetsClient(config);
  }
  return sheetsClient;
}
