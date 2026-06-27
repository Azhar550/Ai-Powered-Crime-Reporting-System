# 🧪 Email Notification Testing Guide

## ✅ Quick Test Methods (Choose One)

### Method 1: Manual Testing (Easiest - 5 minutes)

**Step 1: Start the dev server**
```bash
npm run dev
```

**Step 2: Create a test user**
- Go to: http://localhost:3000/auth/signup
- Email: `test@gmail.com` (use your real email)
- Name: `Test User`
- Password: `TestPassword123`
- Click Sign Up

**Step 3: Submit a test report**
- Go to: http://localhost:3000/submit-report
- Fill in the form (any values)
- Click Submit
- Wait 2-3 seconds

**Step 4: Check your email**
- Look for email from `noreply@yourdomain.com` (or your EMAIL_FROM)
- Subject should be: `Crime Report Submitted Successfully - Report ID: REP...`
- ✅ If you see this = Confirmation email is WORKING

**Step 5: Update report status (requires admin access)**
- If you have admin dashboard access, update the report status
- Check email again for status update notification
- Subject: `Crime Report Status Updated - Report ID: REP...`
- ✅ If you see this = Status update email is WORKING

---

### Method 2: Test Email Service (Advanced - 10 minutes)

Use this to test without going through the UI:

**Step 1: Create a test script**

Create file: `test-email.ts` in project root

```typescript
import { testEmailConfiguration, sendReportConfirmationEmail } from "./lib/email";

async function test() {
  console.log("🧪 Testing email configuration...\n");

  // Test 1: Verify email service configuration
  console.log("Test 1: Verifying email configuration...");
  const configOk = await testEmailConfiguration();
  if (configOk) {
    console.log("✅ Email service is configured correctly!\n");
  } else {
    console.log("❌ Email service configuration failed!\n");
    console.log("Check your .env.local:");
    console.log("- EMAIL_PROVIDER must be set (gmail, outlook, or custom)");
    console.log("- EMAIL_USER must be set");
    console.log("- EMAIL_PASSWORD must be set");
    process.exit(1);
  }

  // Test 2: Send test confirmation email
  console.log("Test 2: Sending test confirmation email...");
  const confirmationSent = await sendReportConfirmationEmail(
    "test@gmail.com",
    "Test User",
    "TEST-001",
    "Test Report Title",
    "This is a test report description",
    "EMERGENCY"
  );

  if (confirmationSent) {
    console.log("✅ Confirmation email sent successfully!");
    console.log("📧 Check your inbox for the email...\n");
  } else {
    console.log("❌ Failed to send confirmation email");
    console.log("Check server logs for error details\n");
    process.exit(1);
  }
}

test();
```

**Step 2: Run the test**
```bash
npx ts-node test-email.ts
```

**Step 3: Check results**
- ✅ If you see "Email service is configured correctly" = Configuration is WORKING
- ✅ If you see "Confirmation email sent successfully" = Email sending is WORKING
- Check your email inbox for the test email

---

### Method 3: API Testing with cURL (Intermediate - 5 minutes)

**Step 1: Sign in to get authentication**

Go to http://localhost:3000/auth/signin and sign in with test credentials.

**Step 2: Test report creation endpoint**

```bash
curl -X POST http://localhost:3000/api/reports/create \
  -H "Content-Type: application/json" \
  -b "cookies.txt" \
  -d '{
    "reportId": "TEST-123",
    "type": "EMERGENCY",
    "specificType": "Violence",
    "title": "Test Report",
    "description": "This is a test",
    "location": "Test Location",
    "latitude": 40.7128,
    "longitude": -74.0060,
    "image": null
  }'
```

Expected response:
```json
{
  "id": "xxxxx",
  "reportId": "TEST-123",
  "userEmail": "your-email@gmail.com",
  "emailSent": false,
  "status": "PENDING",
  ...
}
```

✅ If `"userEmail"` is populated = Email capture is WORKING

**Step 3: Check email**
- ✅ If confirmation email arrives = Email sending is WORKING

---

### Method 4: Database Verification (Technical - 5 minutes)

Check if data is being stored correctly:

**Step 1: Open Prisma Studio**
```bash
npx prisma studio
```

**Step 2: Navigate to Report table**
- Click on "Report" table
- Look for your test reports

**Step 3: Verify fields**
- ✅ `userEmail` field has email address = Email capture is WORKING
- ✅ `emailSent` field is `true` = Confirmation sent successfully
- ✅ `statusEmailsSent` has entries = Status updates tracked

---

## 🔍 Troubleshooting Checklist

### Email Not Sending?

**Check 1: Environment variables**
```bash
# In your .env.local, verify these exist:
EMAIL_PROVIDER=gmail          # ✅ Must be set
EMAIL_USER=your-email         # ✅ Must be set
EMAIL_PASSWORD=app-password   # ✅ Must be set
EMAIL_FROM=your-email         # ✅ Must be set
```

**Check 2: Server logs**
Run dev server and watch for errors:
```bash
npm run dev
# Look for error messages in terminal
```

**Check 3: Database migration**
Verify migration ran successfully:
```bash
npx prisma migrate status
# Should show: Database schema is up to date
```

**Check 4: Email credentials**
For Gmail:
- Use app-specific password, NOT your account password
- Enable 2FA first
- Get password from: https://myaccount.google.com/security

---

## 📊 What to Look For

### Confirmation Email Should Contain:
- ✅ Report ID
- ✅ Report Title
- ✅ Report Type (EMERGENCY/NON_EMERGENCY)
- ✅ Report Description
- ✅ Status: PENDING (yellow badge)
- ✅ Professional HTML formatting
- ✅ Sender: Your EMAIL_FROM address

### Status Update Email Should Contain:
- ✅ Report ID
- ✅ Report Title
- ✅ Old Status → New Status with arrow
- ✅ Color-coded status badges
- ✅ Status explanation message
- ✅ Professional HTML formatting

---

## 🧩 Check Email Service Without UI

Create and run this quick test:

```bash
# 1. Open Node REPL
node

# 2. In the REPL, run:
const { testEmailConfiguration } = require('./lib/email');
testEmailConfiguration().then(result => {
  console.log(result ? '✅ Email config OK' : '❌ Email config failed');
  process.exit();
});

# 3. Should print: ✅ Email config OK
```

---

## 📋 Complete Testing Checklist

- [ ] Dev server running: `npm run dev`
- [ ] .env.local configured with email credentials
- [ ] Database migrated: `npx prisma migrate dev`
- [ ] Signed up with test account
- [ ] Submitted test report
- [ ] Confirmation email received
- [ ] Opened email and verified content
- [ ] Updated report status (if admin)
- [ ] Status update email received
- [ ] Prisma Studio shows userEmail populated
- [ ] Prisma Studio shows emailSent = true

---

## 🚀 Production Testing

Before deploying to production:

**Step 1: Test with real email account**
```bash
EMAIL_PROVIDER=gmail
EMAIL_USER=your-real-email@gmail.com
EMAIL_PASSWORD=your-real-app-password
EMAIL_FROM=your-real-email@gmail.com
```

**Step 2: Send test reports**
- Submit several test reports
- Verify all confirmations arrive

**Step 3: Update statuses**
- Update report statuses
- Verify all updates arrive

**Step 4: Monitor logs**
- Check for any error messages
- Verify no failed sends

**Step 5: Deploy with confidence!**

---

## 📞 If Something Goes Wrong

### "Cannot send email"
1. Check .env.local has EMAIL_PASSWORD
2. For Gmail, verify it's app-specific password
3. Check server logs for error message
4. Verify firewall allows port 587

### "Email arrives but with wrong sender"
1. Check EMAIL_FROM in .env.local
2. May need to verify sender with email provider

### "Email arrives but content is broken"
1. Check email client (try different one)
2. Verify HTML templates render correctly
3. Check report data is being passed correctly

### "emailSent flag not updating"
1. Check database migration ran
2. Verify userEmail is being saved
3. Check server logs for errors

---

## 💡 Pro Tips

**Tip 1:** Use Mailtrap.io for testing without real emails
- Free service that captures all emails
- Perfect for development testing

**Tip 2:** Check spam folder
- Emails might go to spam
- Add sender email to contacts

**Tip 3:** Watch server logs
- Run `npm run dev` to see real-time errors
- Look for email sending messages

**Tip 4:** Use Prisma Studio
- Easy way to see database data
- Run: `npx prisma studio`

**Tip 5:** Test with different email providers
- Gmail easy for development
- Use SendGrid/Mailgun for production scale

---

## ✅ Success Indicators

You'll know it's working when:

1. ✅ Dev server starts without errors
2. ✅ No "Cannot find module nodemailer" errors
3. ✅ Report created successfully
4. ✅ Confirmation email arrives within 5 seconds
5. ✅ Email contains correct Report ID
6. ✅ Database shows userEmail populated
7. ✅ Status update email arrives when status changes
8. ✅ No errors in server logs

---

## 📚 Related Files

- `lib/email.ts` - Email service implementation
- `app/api/reports/create/route.ts` - Report creation endpoint
- `app/api/reports/[reportId]/route.ts` - Status update endpoint
- `EMAIL_CONFIGURATION.md` - Detailed configuration guide

---

**Start with Method 1 (Manual Testing) for fastest verification!**
