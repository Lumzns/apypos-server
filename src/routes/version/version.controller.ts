import { Request, Response } from 'express';
import { IP, API_NOT_AVAILABLE_MAINTENANCE, PORT, WEB_URL, RES_URL } from '../../config.js';
import { createLogger } from '../../middleware/logger.js';
const log = createLogger('version');

export const getVersionData = (req: Request, res: Response) => {
  const versionNumber = (req.params as Record<string, string[]>).splat?.[0];
  const ext = process.env.RENDER_EXTERNAL_URL; const http = ext ? 'https' : (PORT === 443 ? 'https' : 'http'); const host = ext ? ext.replace('https://','') : IP;
  const portSuffix = ext || PORT === 80 || PORT === 443 ? '' : `:${PORT}`;
  let version = {};
  switch (versionNumber) {
    case '01.00.00':
      log.debug(versionNumber);
      version = {
        res: 'http://57.131.193.244/res',
        api: `${http}://${host}${portSuffix}/api`,
        web: WEB_URL,
        maintenance_bucket: `${http}://${host}${portSuffix}/`,
        maintenance_env: 'maintenance_env',
      };
      break;

    case '09.03.06':
      version = {
        res: 'http://57.131.193.244/res',
        api: `${http}://${host}${portSuffix}/api`,
        web: WEB_URL,
        maintenance_bucket: `${http}://${host}${portSuffix}/`,
        maintenance_env: 'maintenance_env',
      };
      if (API_NOT_AVAILABLE_MAINTENANCE) {
        const newMaintenanceFields = {
          new_maintenance_bucket: `${http}://${host}${portSuffix}/`,
          new_maintenance_env: 'maintenance_env',
        };
        version = { ...newMaintenanceFields, ...version };
      }
      break;

    default:
      // Fallback or log unexpected version

      break;
  }

  res.status(200).header('Content-Type', 'application/json').send(version);
};
