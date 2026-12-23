const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController');
const { validateProfilePayload } = require('../middleware/validateProfile');

router.get('/', profileController.getAllProfiles);
router.get('/:id', profileController.getProfileById);
router.post('/', validateProfilePayload, profileController.createProfile);
router.put('/:id', validateProfilePayload, profileController.updateProfile);
router.delete('/:id', profileController.deleteProfile);

module.exports = router;