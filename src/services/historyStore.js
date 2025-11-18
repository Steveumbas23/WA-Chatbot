const { historyMaxEntries } = require("../config/env");

const history = [];
let nextId = 1;

function addEntry({ sender, name, question, reply }) {
  history.push({
    id: nextId++,
    sender,
    name,
    question,
    reply,
    timestamp: new Date().toISOString(),
  });
 
  while (history.length > historyMaxEntries) {
    history.shift();
  }
}

function getEntries() {
  return [...history].reverse();
}

function deleteEntry(id) {
  const index = history.findIndex((entry) => entry.id === id);

  if (index === -1) {
    return false;
  }

  history.splice(index, 1);
  return true;
}

function clearHistory() {
  history.length = 0;
  nextId = 1;
}

module.exports = {
  addEntry,
  getEntries,
  deleteEntry,
  clearHistory,
};
