const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

// Directory where JSON data is stored
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '..', 'data');

/**
 * Safe JSON reader
 */
function readJSON(filename, defaultValue) {
  const filePath = path.join(DATA_DIR, filename);

  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(defaultValue, null, 2));
    return defaultValue;
  }

  try {
    const raw = fs.readFileSync(filePath, 'utf8').trim();
    return raw ? JSON.parse(raw) : defaultValue;
  } catch (err) {
    console.error(`Error reading ${filename}:`, err);
    return defaultValue;
  }
}

/**
 * Safe JSON writer
 */
function writeJSON(filename, obj) {
  const filePath = path.join(DATA_DIR, filename);
  fs.writeFileSync(filePath, JSON.stringify(obj, null, 2));
}

/* --------------------------------------------------
   WATCHLIST
---------------------------------------------------*/

function getWatchlist() {
  return readJSON('watchlist.json', []);
}

function addWatchlistEntry(entry) {
  const list = getWatchlist();
  list.push(entry);
  writeJSON('watchlist.json', list);
}

/* --------------------------------------------------
   REQUESTS
---------------------------------------------------*/

function storeRequest(reqObj) {
  const all = readJSON('requests.json', []);

  // Every request MUST have an ID
  const entry = {
    id: uuidv4(),
    created_at: new Date().toISOString(),
    ...reqObj
  };

  all.push(entry);
  writeJSON('requests.json', all);

  return entry; // VERY IMPORTANT — this ensures stored.id exists!
}

/* --------------------------------------------------
   TRIAGE TASKS
---------------------------------------------------*/

function createTriageTask({ requestId, reason }) {
  const tasks = readJSON('triage.json', []);

  const task = {
    id: uuidv4(),
    request_id: requestId,
    reason,
    status: 'open',
    created_at: new Date().toISOString()
  };

  tasks.push(task);
  writeJSON('triage.json', tasks);

  return task;
}

module.exports = {
  getWatchlist,
  addWatchlistEntry,
  storeRequest,
  createTriageTask,
  readJSON,
  writeJSON
};
