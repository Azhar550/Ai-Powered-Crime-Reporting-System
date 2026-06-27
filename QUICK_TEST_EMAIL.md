# 🧪 Email System - Quick Testing

## ⚡ Fastest Way to Test (2 minutes)

### **Option 1: Automated Test Script**

Run this command:
```bash
npx ts-node test-email.ts
```

This will:
- ✅ Check if .env.local is configured
- ✅ Test email service connection
- ✅ Check database migration
- ✅ Show recent reports and their email status
- ✅ Give you next steps

---

## 📋 Manual Testing (5 minutes)

### **Step 1: Start dev server**
```bash
npm run dev
```

Wait for server to start. You should see:
```
✓ Ready in Xs (on http://localhost:3000)
```

### **Step 2: Create test account**
1. Go to: http://localhost:3000/auth/signup
2. Email: `test@gmail.com` (use your REAL email)
3. Name: `Test User`
4. Password: `Test123!`
5. Click Sign Up

### **Step 3: Submit test report**
1. Go to: http://localhost:3000/submit-report
2. Fill in form (any values work for testing):
   - Type: EMERGENCY
   - Title: Test Crime Report
   - Description: Testing email notifications
3. Click Submit

### **Step 4: Watch server logs**
In the terminal where you ran `npm run dev`, look for:
```
Confirmation email sent to test@gmail.com
```

✅ If you see this = Email is sending

### **Step 5: Check your email**
- Go to your inbox
- Look for email from `noreply@yourdomain.com`
- Subject: `Crime Report Submitted Successfully - Report ID: REP...`

✅ If you see this = Email is WORKING! 🎉

---

## 🔍 Verify Email Was Saved to Database

### **Using Prisma Studio**

```bash
npx prisma studio
```

Then:
1. Click on "Report" table
2. Find your test report
3. Check these fields:
   - `reportId` - Should have the report ID
   - `userEmail` - Should have your email address ✅
   - `emailSent` - Should be `true` ✅
   - `status` - Should be `PENDING`

✅ If all these are correct = Database saving is WORKING

---

## 📊 Status Update Email Test

### **If you have admin access:**

1. After submission, update the report status
   - Open your admin panel
   - Find the test report
   - Change status: `PENDING` → `IN_PROGRESS`

2. Check email again
   - Should receive new email
   - Subject: `Crime Report Status Updated - Report ID: REP...`
   - Contains: `PENDING → IN_PROGRESS` with arrow

✅ If you see this = Status updates are WORKING

---

## 🐛 If Email is NOT Working

### **Check 1: Environment Variables**

Make sure `.env.local` has these exact values:

```env
EMAIL_PROVIDER=gmail
EMAIL_USER=your-actual-email@gmail.com
EMAIL_PASSWORD=your-16-character-app-password
EMAIL_FROM=your-actual-email@gmail.com
```

⚠️ **Gmail users:** Use app-specific password, NOT your regular password
- Get it from: https://myaccount.google.com/security

### **Check 2: Server Logs**

Look at your `npm run dev` terminal for errors like:
```
Error sending confirmation email: Invalid login
```

**Solution:** Gmail app-specific password is wrong

```
Error sending confirmation email: Cannot connect to SMTP
```

**Solution:** Check SMTP_HOST, SMTP_PORT, or firewall blocking

### **Check 3: Database Migration**

Did you run the migration?

```bash
npx prisma migrate dev --name add_email_notifications
```

Check migration status:
```bash
npx prisma migrate status
```

Should show:
```
Database schema is up to date
```

### **Check 4: Email Service**

Test if email service is working:

```bash
node -e "
const { testEmailConfiguration } = require('./lib/email.js');
testEmailConfiguration().then(ok => {
  console.log(ok ? '✅ Email OK' : '❌ Email Failed');
  process.exit();
});
"
```

Should print: `✅ Email OK`

---

## 📧 What Each Email Should Contain

### **Confirmation Email**
- ✅ Subject: `Crime Report Submitted Successfully - Report ID: REP-XXX`
- ✅ Contains: Report ID, Title, Type, Description
- ✅ Status badge: Yellow "PENDING"
- ✅ Message: "Thank you for submitting..."
- ✅ From: Your EMAIL_FROM address

### **Status Update Email**
- ✅ Subject: `Crime Report Status Updated - Report ID: REP-XXX`
- ✅ Shows: `PENDING → IN_PROGRESS` with arrow
- ✅ Color-coded badges
- ✅ Status explanation message
- ✅ From: Your EMAIL_FROM address

---

## ✅ Success Checklist

- [ ] Dev server starts without errors
- [ ] No "Cannot find module nodemailer" errors
- [ ] .env.local configured with email credentials
- [ ] Database migration completed
- [ ] Test account created
- [ ] Test report submitted
- [ ] Confirmation email received in inbox
- [ ] Email contains correct Report ID
- [ ] Prisma Studio shows `userEmail` populated
- [ ] Prisma Studio shows `emailSent = true`
- [ ] Status update email received (if tested)

If all checked = **Email notifications are WORKING! 🎉**

---

## 💡 Pro Tips

**Tip 1: Check spam folder**
- Emails sometimes go to spam
- Check spam/junk folders
- Add sender to contacts to fix

**Tip 2: Use Mailtrap for testing**
- Free service: https://mailtrap.io
- Captures all test emails
- Never sends real emails
- Perfect for development

**Tip 3: Watch server logs**
- Run `npm run dev` in one terminal
- Submit report in another terminal
- Watch for email messages in logs
- Shows real-time what's happening

**Tip 4: Test different statuses**
- Change status to IN_PROGRESS
- Change status to RESOLVED  
- Change status to DISMISSED
- Each should send an email

**Tip 5: Multiple reports**
- Submit 3-4 test reports
- Should get 3-4 confirmation emails
- Tests that system is stable

---

## 🚀 What's Working If Tests Pass

✅ Email service is installed
✅ Email service is configured
✅ Email templates are rendering
✅ Emails are being sent
✅ Emails are reaching inbox
✅ Database is tracking sends
✅ System is production-ready

---

## 📞 If You're Still Having Issues

1. **Re-read EMAIL_CONFIGURATION.md** - Has detailed troubleshooting
2. **Check server logs** - Run `npm run dev` and watch output
3. **Run automated test** - `npx ts-node test-email.ts`
4. **Verify environment** - Double-check .env.local
5. **Reset and retry** - Sometimes a fresh start helps

---

**Start with: `npx ts-node test-email.ts` for quickest verification!**
