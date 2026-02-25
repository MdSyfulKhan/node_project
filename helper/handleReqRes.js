/*
 * ----------------------------------------
 * Title        : Hendle Request Response
 * File Name    : handleReqRes.js
 * Author       : Md Syful Khan
 * Created Date : 2026-02-07
 * Description  : General description
 * ----------------------------------------
 */

// depandencies
const url = require('url');
const { StringDecoder } = require('string_decoder');
const routes = require('../routes');
const { notFoundHandler } = require('../handlers/routesHandlers/NotFoundHandler');

// module scaffolding
const handler = {};

handler.handleReqRes = (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const path = parsedUrl.pathname;
  const trimmedPath = path.replace(/^\/+|\/+$/g, '');
  const method = req.method.toLowerCase();
  const queryStringObject = parsedUrl.query;
  const headersObject = req.headers;

  const requestProperties = {
    parsedUrl,
    path,
    trimmedPath,
    method,
    queryStringObject,
    headersObject
  }

  const chosenHandler = routes[trimmedPath] ? routes[trimmedPath] : notFoundHandler;

  // decoder
  const decoder = new StringDecoder('utf-8');
  let realData = '';

  req.on('data', (buffer) => {
    realData += decoder.write(buffer);
  });

  req.on('end', () => {
    realData += decoder.end();
    chosenHandler(requestProperties, (statusCode, payload) => {
      statusCode = typeof (statusCode) === 'number' ? statusCode : 500;
      payload = typeof (payload) === 'object' ? payload : {};
      payloadString = JSON.stringify(payload);

      res.writeHead(statusCode);
      res.end(payloadString);
    });
  });
}

// export module
module.exports = handler;