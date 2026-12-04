# LogiTrack - Skill

## What is LogiTrack?
LogiTrack is a Logistics KPIs + Admin Tracker built with Google Apps Script, Google Sheets, and Supabase / SQL. It manages shipments, teams, and live KPIs with role-based access and data isolation.

## Skills Demonstrated
- Full-Stack Development: Google Apps Script, HTML, JavaScript
- Database: Google Sheets as DB, Supabase / Postgres, SQL
- APIs: REST APIs, Webhooks, HtmlService
- Security: Role-Based Access Control, Data Isolation, Audit Logs
- Automation: Auto-assign shipments, KPI calculation, Archiving

## How It Works
1. User logs in via `authenticate(email, password)` - checks Teams sheet
2. Role is assigned: `admin` sees all, `team` sees only their own team shipments
3. `getAllData(userTeam, userRole)` filters rows by `assignedTeam`
4. Admin can add / update / delete / archive / assign shipments
5. `getStats()` returns live KPIs: total, pending, transit, delivered, archived

## Key Files
- `Code.gs` - Backend: auth, CRUD, stats, auto-assign
- `Index.html` - Frontend: Dashboard, login, shipment table
- `README.md` - Project overview

## Security Notes
- Data isolation is enforced in backend, not just frontend
- Admin vs Team filtering in `getAllData()`
- Audit-ready: created date and updated date are tracked on every shipment

## Author
Ermalieh Llavado - Full-Stack Developer & AI Automation Specialist
Python, JavaScript, Supabase / SQL, REST APIs, Webhooks, Make.com
