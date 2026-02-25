/*
 * ----------------------------------------
 * Title        : Handle sample routes
 * File Name    : SampleHandler.js
 * Author       : Md Syful Khan
 * Created Date : 2026-02-19
 * Description  : General description
 * ----------------------------------------
 */

// module scaffolding
const handler = {};

handler.sampleHandler = (requestProperties, callback) => {
  console.log('Sample Handler');
  console.log(requestProperties);
  callback(200, { message: 'This is sample url.' });
}

//module export
module.exports = handler; 
