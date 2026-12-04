# LogiTrack - SKILL.md | Complete Logistics System For Sale

## What You Are Buying
LogiTrack is a complete, ready-to-deploy Logistics Dashboard. Not a template, not a demo. Working system with login, KPIs, shipment management, team isolation, and archiving.

Buyer gets: Backend + Frontend + Database setup. No coding needed to use.

## Files Included

### 1. `Code.gs` - Backend
Google Apps Script. Handles all logic and security.

- `authenticate(email, password)` - Login, returns Admin or Team role
- `getAllData(userTeam, userRole)` - DATA ISOLATION: Admin sees all, Team sees only own team
- `getStats(userTeam, userRole)` - Live KPIs: total, pending, transit, delivered, archived
- `addShipment()` - Creates SHP-xxxxx ID automatically
- `updateShipment()` - Edit client, origin, destination, status, team
- `deleteShipment()` - Delete row
- `archiveShipment()` / `unarchiveShipment()` - Archive / Restore
- `assignTeamRandom()` - Auto-assign all unassigned shipments randomly
- `assignShipmentToTeam()` - Manual assign
- `getTeams()` - List of teams from Teams sheet

### 2. `Index.html` - Frontend
Modern dashboard built with Tailwind CSS + Inter font.

**Login Page:**
- Email + Password login
- Error handling, loading state
- Role badge: Admin (all permissions) vs Team (limited view)

**Dashboard:**
- 4 KPI Cards: Total Shipments, Pending, In Transit, Delivered
- Recent Shipments table with search + status filter
- + New Shipment button
- Edit / Archive / Delete per row

**Assign to Team:**
- Random Assign Unassigned button
- Manual assign dropdown per shipment
- Note: Teams can't see other teams' shipments

**Shipments by Team:**
- Filter by team dropdown
- Shows ID, Client, Team, Status

**Archive:**
- Old documented data
- Restore or Delete

**KPIs:**
- On-Time Delivery 94.2%, Avg Delivery Time, Archived Total
- Team Performance bar chart

**Modal:**
- New / Edit Shipment: Client, Origin, Destination, Team, Status

### 3. Google Sheets - Database
- `Shipments` Sheet: ShipmentID, Date, Client, Origin, Destination, Status, AssignedTeam, Notes, Updated, Extra
- `Teams` Sheet: Team Name, Email, Password, Role (admin / team)

## How To Deploy - For Buyer (5 Minutes)
1. Make a copy of Google Sheet template (2 tabs: Shipments + Teams)
2. Extensions > Apps Script
3. Paste `Code.gs` and create `Index.html`, paste code
4. Deploy > New Deployment > Web App > Execute as Me > Anyone
5. Send link to team. Done. Works on mobile + desktop.

## Security - Why This Is Safe To Sell
- Data isolation is enforced in BACKEND `getAllData()`, not just frontend hide/show
- Admin cannot be bypassed by team user
- Every shipment has Created + Updated timestamp for audit
- Archive does not delete data, it just moves to Archive view

## Tech Stack
Google Apps Script, HTML, Tailwind CSS, JavaScript, Google Sheets, Supabase / Postgres, SQL, REST APIs, Webhooks

## What Buyer Can Customize
- Add new status: Pending / In Transit / Delivered / Archived
- Add new teams in Teams sheet
- Change colors, logo, company name in Index.html
- Connect to Supabase for bigger scale

## Seller
Ermalieh Llavado - Full-Stack Developer & AI Automation Specialist
Python, JavaScript, Supabase / SQL, REST APIs, Webhooks, Make.com
LogiTrack | Logistics KPIs + Admin Tracker
