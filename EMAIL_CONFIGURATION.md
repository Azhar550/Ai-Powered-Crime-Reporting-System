# Email Notification Configuration Guide

This guide explains how to set up email notifications for your Crime Report application.

## Overview

The application now sends automated emails to users in two scenarios:

1. **Report Confirmation Email**: Sent when a user creates a new crime report
2. **Status Update Email**: Sent when a report's status changes (PENDING → IN_PROGRESS → RESOLVED/DISMISSED)

## Environment Variables Setup

Add the following variables to your `.env.local` file:

### Gmail Configuration (Recommended for Development)

```env
# Email Provider (options: gmail, outlook, custom)
EMAIL_PROVIDER=gmail

# Gmail Account
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-specific-password
EMAIL_FROM=your-email@gmail.com
```

**Getting Gmail App Password:**

1. Enable 2-Factor Authentication on your Google account
2. Go to [Google Account Security](https://myaccount.google.com/security)
3. Under "How you sign in to Google", find "App passwords"
4. Select "Mail" and "Windows Computer" (or your device)
5. Generate the password and use it in `EMAIL_PASSWORD`

### Outlook Configuration

```env
EMAIL_PROVIDER=outlook
EMAIL_USER=your-email@outlook.com
EMAIL_PASSWORD=your-outlook-password
EMAIL_FROM=your-email@outlook.com
```

### Custom SMTP Server

```env
EMAIL_PROVIDER=custom
EMAIL_USER=your-email@yourserver.com
EMAIL_PASSWORD=your-password
EMAIL_FROM=noreply@yourdomain.com
SMTP_HOST=smtp.yourdomain.com
SMTP_PORT=587
SMTP_SECURE=false
```

## Database Migration

After updating the Prisma schema, run the migration:

```bash
npx prisma migrate dev --name add_email_notifications
```

This will:
- Add `userId`, `userEmail`, `emailSent`, and `statusEmailsSent` fields to the `Report` table
- Create a relationship between `Report` and `User` models

## Installation

Install the required dependency:

```bash
npm install nodemailer
npm install --save-dev @types/nodemailer
```

## Email Features

### Report Confirmation Email

Sent immediately after a user submits a report with:
- Report ID
- Report Title
- Report Type (EMERGENCY/NON_EMERGENCY)
- Report Description
- Current Status (PENDING)
- Confirmation message

### Status Update Email

Sent when report status changes with:
- Report ID
- Report Title
- Status change visualization (OLD → NEW)
- Status-specific message
- Color-coded status badges

## Testing Email Configuration

To test your email setup, use this code snippet in a route or script:

```typescript
import { testEmailConfiguration } from "@/lib/email";

const result = await testEmailConfiguration();
if (result) {
  console.log("Email configuration is working!");
} else {
  console.log("Email configuration failed. Check logs for details.");
}
```

## Troubleshooting

### "Error: Invalid login: 535-5.7.8 Username and Password not accepted"

**Solution**: Make sure you're using an app-specific password for Gmail, not your regular Google password.

### "Error: connect ECONNREFUSED"

**Solution**: Check that your SMTP host, port, and credentials are correct.

### "Error: connect ETIMEDOUT"

**Solution**: Make sure port 587 (or your configured port) is not blocked by your firewall.

### Emails not being sent

1. Check that `EMAIL_PROVIDER` and email credentials are set correctly
2. Look at server logs for error messages
3. Verify that the user email is being stored correctly in the database
4. Ensure the report is being created successfully

## Email Tracking

The system tracks:
- `emailSent`: Boolean flag indicating if confirmation email was sent
- `statusEmailsSent`: JSON object tracking which status update emails were sent

These fields help prevent duplicate emails and track delivery.

## Production Considerations

1. **Use Environment Variables**: Never hardcode credentials
2. **Email Rate Limiting**: Consider adding delays between bulk emails
3. **Error Handling**: Emails are sent asynchronously and won't block report creation
4. **Monitoring**: Monitor email delivery rates and bounces
5. **Sender Reputation**: Start with a small volume and gradually increase
6. **Dedicated Email Service**: Consider SendGrid, Mailgun, or AWS SES for production

## Security Best Practices

1. Store credentials in environment variables only
2. Use app-specific passwords for Gmail
3. Enable SMTP authentication
4. Use TLS/SSL encryption (port 587 or 465)
5. Never log sensitive email data
6. Validate email addresses before sending
7. Implement unsubscribe mechanisms

## API Schema Updates

The `Report` model now includes:

```prisma
model Report {
  id              String          @id @default(cuid())
  reportId        String          @unique
  userId          Int?
  user            User?           @relation(fields: [userId], references: [id], onDelete: SetNull)
  userEmail       String          // Email for notifications
  type            ReportType
  title           String
  description     String
  reportType      String
  location        String?
  latitude        Float?
  longitude       Float?
  image           String?
  status          ReportStatus    @default(PENDING)
  emailSent       Boolean         @default(false)
  statusEmailsSent Json           @default("{}")
  createdAt       DateTime        @default(now())
  updatedAt       DateTime        @updatedAt
}
```

## Next Steps

1. Configure email provider in `.env.local`
2. Run database migration: `npx prisma migrate dev`
3. Test email configuration
4. Deploy and monitor email delivery

## Support

For issues or questions:
- Check the email service logs in the server console
- Verify environment variables are set correctly
- Test SMTP connectivity using an email client or telnet
