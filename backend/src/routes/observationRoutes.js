const express = require ("express");
const router = express.Router();
const observationController = require('../controllers/observationController');

//Create new vitals record
router.post('/observation', observationController.createObservation);

//Get all observations (with optional filters)
router.get('/observation', observationController.getObservations);

//Get single observation
router.get('/observation/:id', observationController.getObservationById);


module.exports = router;