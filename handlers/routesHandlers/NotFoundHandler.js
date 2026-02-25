/*
 * ----------------------------------------
 * Title        : Handle not found routes
 * File Name    : notFoundHandler.js
 * Author       : Md Syful Khan
 * Created Date : 2026-02-19
 * Description  : General description
 * ----------------------------------------
 */

// module scaffolding
const handler = {};

handler.notFoundHandler = (requestProperties, callback) => {
  callback(404, { error: 'Your requested url was not found!' });
}

//module export
module.exports = handler; 
