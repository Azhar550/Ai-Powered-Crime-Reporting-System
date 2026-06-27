# Report Submission Fix

## Problem
Users were seeing "Failed to create report" error when trying to submit reports.

## Root Cause
1. The report creation API wasn't capturing the user ID from the session
2. Error messages were too generic, making it hard to debug

## Changes Made

### 1. `app/api/reports/create/route.ts`
- **Added**: Fetch user ID from database using the authenticated user's email
- **Now captures**: `userId` when creating a report (links report to user account)
- **Improved errors**:
  - Shows database connection errors specifically
  - Shows duplicate reportId errors
  - In development, shows actual error messages for debugging
  - In production, shows generic "Failed to create report" to avoid exposing internals

### 2. Error Handling
- Changed error handling from `error: any` to `error: unknown` for better TypeScript safety
- Added Prisma error codes recognition:
  - `P1001`: Database connection failure → "Cannot connect to database"
  - `P2002`: Duplicate unique field → "Report ID already exists"

## Testing the Fix

### Quick Test (5 minutes)
1. Start dev server:
```bash
npm run dev
```

2. Open browser to http://localhost:3000
3. Sign in with an existing account
4. Go to http://localhost:3000/submit-report
5. Fill out the form:
   - Select incident type (Emergency or Non-Emergency)
   - Choose specific type (Theft, Fire, etc.)
   - Enter title, description, location
   - Optionally upload an image
6. Click "Submit Report"
7. Should see success message or detailed error in the form

### Debugging
If you still see an error:
1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for error messages from the API
4. Check Network tab for `/api/reports/create` response
5. Server logs (npm run dev terminal) should show "Create report error: [details]"

## Expected Behavior After Fix
✅ Report submitted successfully → User gets confirmation email
✅ Report appears in user's dashboard
✅ Report status tracking emails sent on status changes
✅ Detailed errors in development for debugging

## Database Migration
The schema already has `userId` field defined (optional), so no migration needed if the field was already in the DB. If not, run:
```bash
npx prisma migrate dev --name add_userid_to_report
```
