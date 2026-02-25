/*
 * ----------------------------------------
 * Title        : App Routes
 * File Name    : routes.js
 * Author       : Md Syful Khan
 * Created Date : 2026-02-19
 * Description  : General description
 * ----------------------------------------
 */

// depandencies
const { sampleHandler } = require('./handlers/routesHandlers/SampleHandler');

// routes objects - module scaffolding
const routes = {
  'sample': sampleHandler
};


//module export
module.exports = routes; 