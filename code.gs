function getSS() { return SpreadsheetApp.getActiveSpreadsheet(); }
function findSheet(namePart) {
  const ss = getSS();
  const sheets = ss.getSheets();
  const clean = (s) => s.toLowerCase().replace(/[^a-z0-9]/g,'');
  const target = clean(namePart);
  for (let sh of sheets) { if (clean(sh.getName()).includes(target)) return sh; }
  return null;
}
function getShipmentSheet() { return findSheet('shipment'); }
function getTeamsSheet() { return findSheet('teams'); }
function doGet() {
  return HtmlService.createTemplateFromFile('Index').evaluate()
    .setTitle('LogiTrack').addMetaTag('viewport','width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
function authenticate(email, password) {
  try {
    const sheet = getTeamsSheet();
    const data = sheet.getDataRange().getValues();
    for (let i = 1; i < data.length; i++) {
      const team = String(data[i][0] || '').trim();
      const e = String(data[i][1] || '').trim().toLowerCase();
      const p = String(data[i][2] || '').trim();
      const roleRaw = String(data[i][3] || '').trim().toLowerCase();
      const role = roleRaw === 'admin' ? 'admin' : 'team';
      if (e === email.trim().toLowerCase() && p === password.trim()) {
        return { success: true, team: team, role: role, email: e };
      }
    }
    return { success: false, message: 'Invalid credentials' };
  } catch (err) { return { success: false, message: err.message }; }
}
function getAllData(userTeam, userRole) {
  const sheet = getShipmentSheet();
  const values = sheet.getDataRange().getValues();
  if (values.length <= 1) return [];
  let rows = values.slice(1);
  if (userRole !== 'admin') {
    rows = rows.filter(r => String(r[6] || '').trim().toLowerCase() === String(userTeam).trim().toLowerCase());
  }
  return rows.map((r, idx) => {
    if (!r[0]) return null;
    return {
      rowIndex: idx + 2,
      shipmentId: r[0] || '',
      client: r[2] || '',
      origin: r[3] || '',
      destination: r[4] || '',
      assignedTeam: r[6] || '',
      status: r[5] || 'Pending',
      date: r[1] ? Utilities.formatDate(new Date(r[1]), Session.getScriptTimeZone(), 'yyyy-MM-dd') : '',
      isArchived: String(r[5] || '').toLowerCase() === 'archived'
    };
  }).filter(x => x !== null);
}
function getTeams() {
  const sheet = getTeamsSheet();
  const data = sheet.getDataRange().getValues();
  const teams = [];
  for (let i = 1; i < data.length; i++) {
    const team = String(data[i][0]).trim();
    if (team && team.toLowerCase() !== 'admin' && !teams.includes(team)) teams.push(team);
  }
  return teams;
}
function getStats(userTeam, userRole) {
  const all = getAllData(userTeam, userRole);
  const active = all.filter(x => !x.isArchived);
  return { total: active.length, pending: active.filter(x => x.status.toLowerCase() === 'pending').length, transit: active.filter(x => x.status.toLowerCase().includes('transit')).length, delivered: active.filter(x => x.status.toLowerCase() === 'delivered').length, archived: all.filter(x => x.isArchived).length };
}
function addShipment(form) {
  const sheet = getShipmentSheet();
  const newId = 'SHP-' + (10000 + Math.floor(Math.random()*90000));
  sheet.appendRow([newId, new Date(), form.client, form.origin, form.destination, form.status || 'Pending', form.assignedTeam || '', '', new Date(), '']);
  return { success: true, shipmentId: newId };
}
function updateShipment(rowIndex, form) {
  const sheet = getShipmentSheet();
  sheet.getRange(rowIndex, 1).setValue(form.shipmentId);
  sheet.getRange(rowIndex, 3).setValue(form.client);
  sheet.getRange(rowIndex, 4).setValue(form.origin);
  sheet.getRange(rowIndex, 5).setValue(form.destination);
  sheet.getRange(rowIndex, 6).setValue(form.status);
  sheet.getRange(rowIndex, 7).setValue(form.assignedTeam);
  sheet.getRange(rowIndex, 9).setValue(new Date());
  return { success: true };
}
function deleteShipment(rowIndex) { getShipmentSheet().deleteRow(rowIndex); return { success: true }; }
function archiveShipment(rowIndex) { getShipmentSheet().getRange(rowIndex, 6).setValue('Archived'); return { success: true }; }
function unarchiveShipment(rowIndex) { getShipmentSheet().getRange(rowIndex, 6).setValue('Delivered'); return { success: true }; }
function assignTeamRandom() {
  const teams = getTeams(); if (teams.length === 0) return { success: false, message: 'No teams found' };
  const sheet = getShipmentSheet(); const data = sheet.getDataRange().getValues(); let count = 0;
  for (let i = 1; i < data.length; i++) {
    if (!data[i][0]) continue;
    const team = String(data[i][6] || '').trim();
    const status = String(data[i][5] || '').toLowerCase();
    if (!team && status !== 'archived') {
      const randomTeam = teams[Math.floor(Math.random()*teams.length)];
      sheet.getRange(i+1, 7).setValue(randomTeam); count++;
    }
  }
  return { success: true, assigned: count };
}
function assignShipmentToTeam(rowIndex, teamName) { getShipmentSheet().getRange(rowIndex, 7).setValue(teamName); getShipmentSheet().getRange(rowIndex, 9).setValue(new Date()); return { success: true }; }
