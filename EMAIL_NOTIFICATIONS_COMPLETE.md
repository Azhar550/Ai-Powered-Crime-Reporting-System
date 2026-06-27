# 📧 Email Notifications Implementation - Complete Guide

## 🎯 What's New

Your Crime Report application now automatically sends emails to users at two key points:

```
User Signs Up/Signs In
        ↓
   Creates Report
        ↓
    [EMAIL 1] ← Confirmation Email with Report ID
        ↓
Admin Updates Status
        ↓
  [EMAIL 2] ← Status Update (PENDING → IN_PROGRESS → RESOLVED)
```

---

## 📋 Implementation Checklist

### ✅ Completed
- [x] Email service infrastructure created (`lib/email.ts`)
- [x] Database schema updated (added email fields to Report model)
- [x] Report creation endpoint updated (captures email, sends confirmation)
- [x] Report update endpoint updated (sends status notifications)
- [x] Professional HTML email templates created
- [x] Support for Gmail, Outlook, custom SMTP
- [x] Environment configuration documented
- [x] Database migration files prepared

### 🔧 To Do
- [ ] Configure `.env.local` with email credentials
- [ ] Run database migration: `npx prisma migrate dev`
- [ ] Test email sending
- [ ] Deploy to production

---

## 🚀 Getting Started (5 Minutes)

### Step 1: Configure Email Provider

Add to `.env.local`:

```env
# Gmail (easiest for development)
EMAIL_PROVIDER=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-specific-password
EMAIL_FROM=your-email@gmail.com
```

**Getting Gmail App Password:**
1. Enable 2FA: https://myaccount.google.com/security
2. Go to App passwords
3. Select Mail + Windows (or your device)
4. Copy generated password to EMAIL_PASSWORD

### Step 2: Install & Migrate

```bash
# Install dependencies
npm install

# Run migration
npx prisma migrate dev --name add_email_notifications
```

### Step 3: Test

1. Sign up for account
2. Submit a crime report
3. Check your email inbox for confirmation
4. Update report status (requires admin)
5. Check email for status change notification

---

## 📧 Email Types

### 1. Report Confirmation Email
**When:** Immediately after report submission
**Contains:**
- ✉️ Report ID (for reference)
- 📋 Report title and type
- 📝 Report description
- 🔔 Status: PENDING
- ✅ Confirmation message

**Example Subject:** `Crime Report Submitted Successfully - Report ID: REP123`

### 2. Status Update Email
**When:** When report status changes
**Contains:**
- ✉️ Report ID
- 📋 Report title
- 🔄 Status transition with visualization
- 📊 Color-coded status badges
- 💬 Status-specific message

**Example Subject:** `Crime Report Status Updated - Report ID: REP123`

**Status Messages:**
- `PENDING` → "Your report is pending review by our team."
- `IN_PROGRESS` → "Your report is currently being investigated."
- `RESOLVED` → "Your report has been resolved. Thank you for your contribution."
- `DISMISSED` → "Your report was reviewed and dismissed."

---

## 🗄️ Database Changes

### Report Model - New Fields

```prisma
model Report {
  // ... existing fields ...
  
  // NEW EMAIL FIELDS
  userId          Int?           // Link to User
  user            User?          // Relationship to User
  userEmail       String         // Email for notifications
  emailSent       Boolean        // Confirmation email sent?
  statusEmailsSent Json          // Track status update emails
  
  // ... rest of fields ...
}

model User {
  // ... existing fields ...
  reports         Report[]       // User's reports
}
```

### Migration Steps

```bash
# Generate migration
npx prisma migrate dev --name add_email_notifications

# This will:
# 1. Add new columns to Report table
# 2. Create foreign key relationship
# 3. Create indexes for performance
```

---

## 📁 Files Created/Modified

### New Files
```
lib/email.ts                          # Email service & templates
EMAIL_CONFIGURATION.md                # Detailed setup guide
EMAIL_IMPLEMENTATION_SUMMARY.md       # Complete overview
QUICK_START_EMAIL.md                  # Quick reference
MIGRATION_NOTES.md                    # Migration instructions
setup-email-notifications.sh          # Linux/Mac setup script
setup-email-notifications.bat         # Windows setup script
```

### Modified Files
```
package.json                          # Added nodemailer
prisma/schema.prisma                  # Added email fields
app/api/reports/create/route.ts       # Send confirmation email
app/api/reports/[reportId]/route.ts   # Send status email
```

---

## 🔧 Configuration Options

### Gmail Setup
```env
EMAIL_PROVIDER=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=app-specific-password
EMAIL_FROM=your-email@gmail.com
```

### Outlook Setup
```env
EMAIL_PROVIDER=outlook
EMAIL_USER=your-email@outlook.com
EMAIL_PASSWORD=outlook-password
EMAIL_FROM=your-email@outlook.com
```

### Custom SMTP Setup
```env
EMAIL_PROVIDER=custom
EMAIL_USER=your-email@yourdomain.com
EMAIL_PASSWORD=your-password
EMAIL_FROM=noreply@yourdomain.com
SMTP_HOST=smtp.yourdomain.com
SMTP_PORT=587
SMTP_SECURE=false
```

---

## 🔐 Security Features

✅ **Credentials in Environment Variables** - Never hardcoded
✅ **App-Specific Passwords** - Gmail support
✅ **TLS/SSL Encryption** - Secure SMTP connection
✅ **Email Tracking** - Prevent duplicate sends
✅ **Asynchronous Sending** - Won't block user requests
✅ **Error Handling** - Graceful failures

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| "Invalid login" (Gmail) | Use app-specific password, not regular password |
| "Connect ECONNREFUSED" | Check SMTP host and port are correct |
| "Connect ETIMEDOUT" | Firewall may be blocking the port |
| Emails not sending | Check EMAIL_PROVIDER and credentials in .env |
| No confirmation email | Verify user email is being captured correctly |

See `EMAIL_CONFIGURATION.md` for detailed troubleshooting.

---

## 📊 How It Works

### Report Creation Flow
```
POST /api/reports/create
    ↓
Validate request
    ↓
Create report in database
    ↓
Capture user email from session
    ↓
Return 201 response to user
    ↓
[Async] Send confirmation email
    ↓
[Async] Update emailSent flag to true
```

### Status Update Flow
```
PATCH /api/reports/[reportId]
    ↓
Validate status change
    ↓
Get current report (old status & email)
    ↓
Update report status in database
    ↓
Return 200 response to admin
    ↓
[Async] Send status update email
    ↓
[Async] Update statusEmailsSent JSON with timestamp
```

---

## 🧪 Testing Guide

### Manual Testing

1. **Confirmation Email Test:**
   ```
   1. Sign up with test email
   2. Submit crime report
   3. Check email inbox
   4. Verify Report ID matches
   ```

2. **Status Update Test:**
   ```
   1. As admin, get report ID
   2. Update status via API
   3. Check email inbox
   4. Verify old → new status shown
   ```

3. **Database Check:**
   ```bash
   # Check userEmail captured
   SELECT id, reportId, userEmail, emailSent FROM "Report" LIMIT 5;
   
   # Check status emails sent
   SELECT id, reportId, statusEmailsSent FROM "Report" LIMIT 5;
   ```

---

## 🚀 Production Deployment

### Pre-Deployment Checklist

- [ ] Email credentials configured in hosting environment
- [ ] Database migration run on production DB
- [ ] Email templates reviewed and customized
- [ ] Test email sent successfully
- [ ] Email delivery monitoring set up
- [ ] Error logging configured
- [ ] Rate limiting considered for bulk sends
- [ ] Unsubscribe mechanism implemented (optional)

### Production Email Services

Consider using for production:
- **SendGrid** - High deliverability, great documentation
- **Mailgun** - Good pricing, detailed reporting
- **AWS SES** - Integrated with AWS infrastructure
- **Brevo** (formerly Sendinblue) - European-friendly

---

## 📚 Additional Resources

See included documentation:
- `EMAIL_CONFIGURATION.md` - Complete setup guide
- `EMAIL_IMPLEMENTATION_SUMMARY.md` - Technical overview
- `QUICK_START_EMAIL.md` - Quick reference
- `MIGRATION_NOTES.md` - Database migration details

---

## ❓ FAQ

**Q: Will emails slow down report creation?**
A: No! Emails are sent asynchronously and won't block the API response.

**Q: What if email sending fails?**
A: Report is still created successfully. Failures are logged but don't affect users.

**Q: Can users unsubscribe?**
A: Current implementation sends all emails. You can add unsubscribe functionality in Email templates.

**Q: How do I test without sending real emails?**
A: Use Mailtrap (mailboxes.cc) or similar service to catch emails during testing.

**Q: Can I customize email templates?**
A: Yes! Edit the template functions in `lib/email.ts`.

---

## 📞 Support

For issues:
1. Check `EMAIL_CONFIGURATION.md` troubleshooting section
2. Verify environment variables are set correctly
3. Check server logs for error messages
4. Test SMTP credentials with your email client

---

**✅ Implementation Complete!**

Your users will now receive email notifications about their crime reports automatically.
