/**
 * -------------------------------
 * Project Name : Uptime monitoring application
 * File Name    : index.js
 * Author       : Md Syful Khan
 * Created Date : 2026-02-05
 * Description  : Project description here
 * -------------------------------
 */


// depandencies
const http = require('http');
const { handleReqRes } = require('./helper/handleReqRes');
const environments = require('./helper/environments');
const data = require('./lib/data');

// app object - module scaffolding
const app = {};

// testing file system
data.create('test', 'newFile', { 'name': 'Bangladesh', 'language': 'Bangla' }, function (err) {
  console.log(`Error was: `, err);
});

// data.read('test', 'newFile', function (err, data) {
//   console.log(data);
// });

// data.update('test', 'newFile', { 'name': 'England', 'language': 'English' }, function (err) {
//   console.log(err);
// });

// data.delete('test', 'newFile', function (err) {
//   console.log(err);
// });

// create server
app.createServer = () => {
  const server = http.createServer(handleReqRes);
  server.listen(environments.port, () => {
    console.log(`Server is running on port: ${environments.port}`);
  });
}

// start the server
app.createServer();

