import express from 'express';
import { protect, restrictTo } from '../middleware/auth.js';
import {
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

  createActivity,
  getActivities,
} from '../controllers/activity.controller.js';

const router = express.Router();

router.use(protect, restrictTo('user', 'client'));

router.post('/', createActivity);
router.get('/', getActivities);

export default router;
