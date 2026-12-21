'use strict';
const L = require('./_lib');
const fs = require('node:fs');
const path = require('node:path');
module.exports = L.handler(async (req, res) => {
  res.setHeader('Cache-Control','private, no-store');
  try {
    await L.requireUser(req);
  } catch (err) {
    if (err.status !== 401) throw err;
    res.statusCode = 302;
    res.setHeader('Location','/');
    return res.end();
  }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end(fs.readFileSync(path.join(__dirname,'..','data','aminolyzer.html')));
}, {method: 'GET'});
