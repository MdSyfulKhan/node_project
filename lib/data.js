/*
 * ----------------------------------------
 * Title        : Library 
 * File Name    : data.js
 * Author       : Md Syful Khan
 * Created Date : 2026-02-20
 * Description  : General description
 * ----------------------------------------
 */

// dependancies 
const fs = require('fs');
const path = require('path');

// module - scaffolding
const lib = {};

// base directory of the data folder
lib.basedir = path.join(__dirname, '../.data/');

// write data to file
lib.create = function (dir, fileName, data, callback) {
  // open file for writing
  fs.open(`${lib.basedir + dir}/${fileName}.json`, 'wx', function (err, fileDescriptor) {
    if (!err && fileDescriptor) {
      // convert data to string
      const srtingData = JSON.stringify(data);

      // write data to file and then close it 
      fs.writeFile(fileDescriptor, srtingData, function (err) {
        if (!err) {
          fs.close(fileDescriptor, function (err) {
            if (!err) {
              callback(false);
            } else {
              callback('Error closing the the new file!');
            }
          });
        } else {
          callback('Error writing to new file!');
        }
      });
    } else {
      callback('Could not create new file, it may already exists!');
    }
  });
}

// read data from file 
lib.read = function (dir, fileName, callback) {
  fs.readFile(`${lib.basedir + dir}/${fileName}.json`, 'utf8', function (err, data) {
    callback(err, data);
  });
}

// update data from file
lib.update = function (dir, fileName, data, callback) {
  // open file file writing
  fs.open(`${lib.basedir + dir}/${fileName}.json`, 'r+', function (err, fileDescriptor) {
    if (!err && fileDescriptor) {
      // convert data to string
      const stringData = JSON.stringify(data);
      // truncate the file
      fs.ftruncate(fileDescriptor, function (err) {
        if (!err) {
          fs.writeFile(fileDescriptor, stringData, function (err) {
            if (!err) {
              fs.close(fileDescriptor, function (err) {
                if (!err) {
                  callback(false);
                } else {
                  callback('Error closing file');
                }
              });
            } else {
              callback("Error writing to file.");
            }
          });
        } else {
          callback('Error truncating file.');
        }
      });
    } else {
      callback('Error updating. File may not exist.');
    }
  });
}

// delete existing file
lib.delete = function (dir, fileName, callback) {
  // unlink file
  fs.unlink(`${lib.basedir + dir}/${fileName}.json`, function (err) {
    if (!err) {
      callback(false);
    } else {
      callback('Error deleting file.');
    }
  });
}


// export module
module.exports = lib;