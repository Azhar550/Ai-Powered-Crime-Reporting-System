# 📇 EMAIL NOTIFICATIONS - QUICK REFERENCE CARD

## 🚀 60-Second Setup

```bash
# 1. Update .env.local
EMAIL_PROVIDER=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=app-password
EMAIL_FROM=your-email@gmail.com

# 2. Install & Migrate
npm install
npx prisma migrate dev --name add_email_notifications

# 3. Test
# Submit a report → Check your email ✅
```

---

## 📧 WHAT EMAILS ARE SENT?

### Report Confirmation
- **When:** User submits report
- **Subject:** "Crime Report Submitted Successfully - Report ID: [ID]"
- **Contains:** Report details, ID, status
- **To:** User's email from signup/signin

### Status Update
- **When:** Report status changes
- **Subject:** "Crime Report Status Updated - Report ID: [ID]"
- **Contains:** Old status → New status
- **To:** User's email from signup/signin

---

## ⚙️ CONFIGURATION

### Gmail (Easy)
```env
EMAIL_PROVIDER=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=16-char-app-password
EMAIL_FROM=your-email@gmail.com
```
Get app password: https://myaccount.google.com/security

### Outlook
```env
EMAIL_PROVIDER=outlook
EMAIL_USER=your-email@outlook.com
EMAIL_PASSWORD=password
EMAIL_FROM=your-email@outlook.com
```

### Custom SMTP
```env
EMAIL_PROVIDER=custom
EMAIL_USER=user@domain.com
EMAIL_PASSWORD=password
EMAIL_FROM=noreply@domain.com
SMTP_HOST=smtp.domain.com
SMTP_PORT=587
SMTP_SECURE=false
```

---

## 🔑 KEY COMMANDS

```bash
# Install dependencies
npm install

# Run migration
npx prisma migrate dev --name add_email_notifications

# Check migration status
npx prisma migrate status

# Test configuration (in your code)
import { testEmailConfiguration } from "@/lib/email";
const works = await testEmailConfiguration();

# View database changes
npx prisma studio
```

---

## 📁 KEY FILES

| File | Purpose |
|------|---------|
| `lib/email.ts` | Email service & templates |
| `.env.local` | Your configuration (don't commit) |
| `README_EMAIL_NOTIFICATIONS.md` | Documentation index |
| `QUICK_START_EMAIL.md` | Setup guide |
| `IMPLEMENTATION_CHECKLIST.md` | Verification steps |

---

## 🐛 QUICK TROUBLESHOOTING

| Error | Fix |
|-------|-----|
| "Invalid login" | Use app-specific password for Gmail |
| "Cannot connect" | Check EMAIL_USER, EMAIL_PASSWORD, SMTP settings |
| No emails sent | Verify .env.local has EMAIL_PROVIDER |
| Emails in spam | Use professional email service (SendGrid, Mailgun) |

See `EMAIL_CONFIGURATION.md` for detailed troubleshooting.

---

## ✅ VERIFICATION CHECKLIST

- [ ] `.env.local` configured with email credentials
- [ ] `npm install` completed
- [ ] Database migration run successfully
- [ ] Test report submitted
- [ ] Confirmation email received
- [ ] Report status updated
- [ ] Status update email received
- [ ] No errors in server logs

See `IMPLEMENTATION_CHECKLIST.md` for complete checklist.

---

## 🗄️ DATABASE CHANGES

### New Report Fields
```sql
userId           INT           -- User who created report
userEmail        TEXT          -- Email address
emailSent        BOOLEAN       -- Confirmation sent?
statusEmailsSent JSONB         -- Status updates sent
```

### Migration Command
```bash
npx prisma migrate dev --name add_email_notifications
```

---

## 📊 DATA FLOW

```
Submit Report → Store userEmail → Send confirmation email
                                ↓
                          Update emailSent = true

Update Status → Get userEmail → Send status email
                                ↓
                          Update statusEmailsSent
```

---

## 🎯 WHAT CHANGED

### Modified Files
- `package.json` - Added nodemailer
- `prisma/schema.prisma` - Added email fields
- `app/api/reports/create/route.ts` - Send confirmation
- `app/api/reports/[reportId]/route.ts` - Send status update

### New Files
- `lib/email.ts` - Email service
- Multiple documentation files

### Database
- Added 4 new columns to Report table
- Created 2 new indexes
- Added User-Report relationship

---

## 📋 EMAIL TEMPLATE INFO

### Confirmation Email
- Header: Professional gradient
- Content: Report ID, title, type, description
- Status badge: PENDING (yellow)
- Footer: Non-reply notice

### Status Email
- Header: Professional gradient
- Status transition: OLD → NEW
- Color-coded badges:
  - PENDING: Yellow
  - IN_PROGRESS: Blue
  - RESOLVED: Green
  - DISMISSED: Red
- Message explaining status change

---

## 🚀 DEPLOYMENT CHECKLIST

- [ ] Email provider credentials added to production environment
- [ ] Database migration run on production database
- [ ] Test email sent successfully
- [ ] Error logging configured
- [ ] Email delivery monitoring set up
- [ ] Firewall allows SMTP port (usually 587)
- [ ] Email from address validated
- [ ] Documentation shared with team

---

## 📞 NEED HELP?

1. **Quick answer?** Check this card
2. **Still confused?** Read `QUICK_START_EMAIL.md`
3. **Error?** Check `EMAIL_CONFIGURATION.md` troubleshooting
4. **Want details?** Read `EMAIL_NOTIFICATIONS_COMPLETE.md`
5. **Verify setup?** Use `IMPLEMENTATION_CHECKLIST.md`

---

## 💡 TIPS & TRICKS

✨ **Tip 1:** Use app-specific password for Gmail (not your account password)
✨ **Tip 2:** Test with your own email first
✨ **Tip 3:** Check spam folder for test emails
✨ **Tip 4:** Use Mailtrap.io for testing without sending real emails
✨ **Tip 5:** Save app-specific password somewhere safe (you can't retrieve it)
✨ **Tip 6:** Monitor email delivery rates in production
✨ **Tip 7:** Consider SendGrid/Mailgun for production scale

---

## 📱 MOBILE-FRIENDLY

All email templates are responsive and look great on:
- ✅ Desktop email clients
- ✅ Mobile phones
- ✅ Tablets
- ✅ Webmail (Gmail, Outlook)

---

## 🔐 SECURITY REMINDERS

🔒 Never commit `.env.local` to git
🔒 Use app-specific passwords (not account password)
🔒 Keep credentials in environment variables only
🔒 Enable 2FA for email accounts
🔒 Use TLS/SSL for SMTP connections
🔒 Monitor email delivery and bounce rates

---

## ✨ FEATURES SUMMARY

✅ Automatic email confirmations
✅ Status update notifications
✅ Professional HTML templates
✅ Multiple email providers
✅ Error handling
✅ Delivery tracking
✅ Async sending (non-blocking)
✅ Security best practices
✅ Production ready
✅ Comprehensive documentation

---

**Everything you need is in this reference card!**

For more details, see [`README_EMAIL_NOTIFICATIONS.md`](README_EMAIL_NOTIFICATIONS.md)

---

**Created:** December 3, 2025
**Status:** ✅ Complete & Ready
**Quality:** Production-Ready
