# 📋 Email Notifications - Implementation Checklist

Use this checklist to ensure email notifications are properly set up in your Crime Report application.

## ✅ Pre-Setup Phase

- [ ] Read `EMAIL_NOTIFICATIONS_COMPLETE.md` for overview
- [ ] Review `QUICK_START_EMAIL.md` for quick reference
- [ ] Have email credentials ready (Gmail app password or SMTP details)
- [ ] Backup current database (recommended)

## ✅ Installation Phase

### Step 1: Dependencies
- [ ] Run `npm install` to install nodemailer
- [ ] Verify `nodemailer` added to `package.json`
- [ ] Verify `@types/nodemailer` added to devDependencies

### Step 2: Environment Configuration
- [ ] Create or update `.env.local` file
- [ ] Add `EMAIL_PROVIDER` variable
- [ ] Add `EMAIL_USER` variable
- [ ] Add `EMAIL_PASSWORD` variable
- [ ] Add `EMAIL_FROM` variable
- [ ] If custom SMTP: add `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`
- [ ] DO NOT commit `.env.local` to git

### Step 3: Database Setup
- [ ] Backup current database
- [ ] Run `npx prisma migrate dev --name add_email_notifications`
- [ ] Verify migration completed successfully
- [ ] Check database has new Report fields:
  - [ ] `userId` column
  - [ ] `userEmail` column
  - [ ] `emailSent` column
  - [ ] `statusEmailsSent` column
- [ ] Verify User model has `reports` relationship

## ✅ Code Verification

### Files to Verify Exist
- [ ] `lib/email.ts` - Email service file created
- [ ] `EMAIL_CONFIGURATION.md` - Configuration guide
- [ ] `EMAIL_IMPLEMENTATION_SUMMARY.md` - Implementation overview

### Files Updated Correctly
- [ ] `package.json` - Contains nodemailer
- [ ] `prisma/schema.prisma` - Contains email fields
- [ ] `app/api/reports/create/route.ts` - Imports and calls email functions
- [ ] `app/api/reports/[reportId]/route.ts` - Sends status update emails

## ✅ Testing Phase

### Email Configuration Test
- [ ] Test credentials by checking server logs on startup
- [ ] Verify no connection errors in console
- [ ] Test SMTP connection if custom provider

### Functional Tests
- [ ] Sign up for new account
- [ ] Submit a crime report
- [ ] Check email for confirmation message
- [ ] Verify Report ID appears in confirmation email
- [ ] Verify email was received within 1-5 minutes

### Status Update Test
- [ ] Get a report ID from database
- [ ] Update report status via API (requires admin/auth)
- [ ] Check email for status update notification
- [ ] Verify status transition shown correctly
- [ ] Verify new status is correct

### Database Verification
- [ ] Check `userEmail` field populated for new reports
- [ ] Check `emailSent` is true after confirmation sent
- [ ] Check `statusEmailsSent` JSON updated after status changes
- [ ] Verify no duplicate emails are sent

## ✅ Monitoring & Maintenance

### Logging
- [ ] Check server logs for email sending confirmation
- [ ] Monitor for email sending errors
- [ ] Set up error alerts if available

### Performance
- [ ] Confirm email sending doesn't slow API
- [ ] Verify asynchronous sending works correctly
- [ ] Monitor database query performance

### Issues
- [ ] No emails received? Check `.env.local` configuration
- [ ] Check SMTP credentials are correct
- [ ] Verify email not going to spam folder
- [ ] Check firewall not blocking SMTP port

## ✅ Production Deployment

### Before Going Live
- [ ] All tests passing locally
- [ ] Email configuration tested
- [ ] Database migrated on production
- [ ] Email credentials added to production environment
- [ ] SSL/TLS verified for SMTP
- [ ] Error handling verified
- [ ] Email templates reviewed

### After Deployment
- [ ] Test email sending in production environment
- [ ] Monitor first email sends
- [ ] Set up email delivery tracking
- [ ] Monitor bounce rates
- [ ] Set up alerts for email failures
- [ ] Document email provider for team

## ✅ Optional Enhancements

- [ ] Add unsubscribe link to email templates
- [ ] Customize email templates with branding
- [ ] Add email rate limiting
- [ ] Add email retry logic
- [ ] Set up email service monitoring
- [ ] Add user email notification preferences
- [ ] Create email analytics dashboard
- [ ] Add multiple email provider support

## 📊 Verification Checklist - Final

Run these commands to verify everything:

```bash
# 1. Check dependencies installed
npm list nodemailer

# 2. Check database migration exists
ls prisma/migrations/

# 3. Check email service file exists
ls -la lib/email.ts

# 4. Check environment variables
# (Don't echo credentials, just verify they exist)
if [ -z "$EMAIL_USER" ]; then echo "Missing EMAIL_USER"; fi

# 5. Check API routes have email imports
grep -r "sendReportConfirmationEmail" app/api/reports/create/
grep -r "sendStatusUpdateEmail" app/api/reports/

# 6. Verify database schema
npx prisma db push --dry-run
```

## 🆘 If Something Goes Wrong

1. **Check `.env.local` configuration:**
   ```
   - EMAIL_PROVIDER is set
   - EMAIL_USER matches your email
   - EMAIL_PASSWORD is correct (not regular password for Gmail)
   - All required fields are filled
   ```

2. **Check database migration:**
   ```
   npx prisma migrate status
   npx prisma db push
   ```

3. **Check email service:**
   - Look for error logs in terminal
   - Verify SMTP credentials work with email client
   - Check firewall not blocking port 587 (or configured port)

4. **Check report creation:**
   - Verify user is authenticated
   - Verify user email exists in session
   - Check database that userEmail is stored

5. **Check status updates:**
   - Verify report exists in database
   - Verify userEmail field is populated
   - Check that status actually changed

## 📞 Support Resources

- `EMAIL_CONFIGURATION.md` - Complete setup guide
- `QUICK_START_EMAIL.md` - Quick reference
- `EMAIL_IMPLEMENTATION_SUMMARY.md` - Technical details
- `lib/email.ts` - Source code with comments

---

**Once all items are checked, your email notification system is ready for use!**
