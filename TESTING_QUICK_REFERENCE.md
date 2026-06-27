# 📋 Email Testing Quick Reference

## 🚀 FASTEST TEST (Copy-Paste These Commands)

### **Test 1: Run Automated Test (30 seconds)**
```bash
npx ts-node test-email.ts
```
**Shows:** Email config status, database status, recent reports

---

### **Test 2: Start Dev Server (Immediate)**
```bash
npm run dev
```
**Wait for:** `✓ Ready in Xs` message

**Then in browser:**
1. http://localhost:3000/auth/signup → Create account
2. http://localhost:3000/submit-report → Submit report
3. Check email inbox in 2-3 seconds

---

### **Test 3: Check Database (1 minute)**
```bash
npx prisma studio
```
**Then:** Click Report table → Find your report → Check:
- `userEmail` = your email ✅
- `emailSent` = true ✅

---

## 📊 Test Results Table

| Test | Command | Expected Output |
|------|---------|-----------------|
| Env vars | Check .env.local | EMAIL_PROVIDER=gmail, EMAIL_USER set |
| Email service | `npx ts-node test-email.ts` | "Email service configured correctly" |
| Database | `npx prisma studio` | Reports visible with userEmail |
| Confirmation email | Submit report | Email in inbox within 5s |
| Status update | Update status | Email in inbox within 5s |
| Server logs | `npm run dev` | "Confirmation email sent" messages |

---

## ✅ What SUCCESS Looks Like

### **In Terminal (after `npm run dev`):**
```
✓ Compiled successfully
Confirmation email sent to your-email@gmail.com
Status update email sent to your-email@gmail.com
```

### **In Email Inbox:**
```
Subject: Crime Report Submitted Successfully - Report ID: REP-001
From: noreply@yourdomain.com
[Professional HTML email with report details]
```

### **In Prisma Studio:**
```
reportId: "REP-001"
userEmail: "your-email@gmail.com"
emailSent: true ✅
status: "PENDING"
```

---

## ❌ What FAILURE Looks Like

### **Error in Terminal:**
```
Error sending confirmation email: Invalid login
```
**Fix:** Gmail password is wrong or not app-specific

---

### **No Email in Inbox:**
```
Check spam folder first ↓
Then verify:
1. .env.local has EMAIL_USER correct
2. EMAIL_PASSWORD is app-specific (for Gmail)
3. Migration ran: npx prisma migrate status
```

---

### **Error: "Cannot find module nodemailer"**
```
You haven't installed dependencies yet
Run: npm install
```

---

### **Prisma Studio shows empty database:**
```
No reports in database
Actions:
1. Submit a report via UI first
2. Then run: npx prisma studio
```

---

## 🔧 Quick Configuration Check

```bash
# Verify .env.local has all 4 required values:
cat .env.local | grep EMAIL
```

**Expected output:**
```
EMAIL_PROVIDER=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=xxxxxxxxxxxxxxxx
EMAIL_FROM=your-email@gmail.com
```

---

## 📱 Mobile & Cross-Browser Test

| Browser | Status | Notes |
|---------|--------|-------|
| Gmail web | ✅ Test here | Most common |
| Gmail mobile | ✅ Test here | Mobile friendly HTML |
| Outlook | ✅ Test here | Good compatibility |
| Apple Mail | ✅ Test here | Sometimes formatting issues |

---

## 🎯 3-Step Verification Process

### **STEP 1: Configuration** (30 seconds)
```
✅ .env.local has EMAIL_PROVIDER, EMAIL_USER, EMAIL_PASSWORD, EMAIL_FROM
```

### **STEP 2: Service** (30 seconds)
```bash
npx ts-node test-email.ts
✅ Shows "Email service configured correctly"
```

### **STEP 3: Real Test** (3 minutes)
```
npm run dev
→ Create account
→ Submit report  
→ Check email inbox
✅ Email received
```

**Done! 🎉**

---

## 📊 Testing Matrix

```
Environment Variables Set?
  ├─ YES → Continue
  └─ NO  → Set them in .env.local

Email Service Working?
  ├─ YES → Continue
  └─ NO  → Check credentials

Database Connected?
  ├─ YES → Continue
  └─ NO  → Run: npx prisma migrate dev

Report Submitted?
  ├─ YES → Continue
  └─ NO  → Go to http://localhost:3000/submit-report

Email Received?
  ├─ YES → ✅ WORKING!
  └─ NO  → Check spam folder, verify settings
```

---

## 🆘 Emergency Troubleshooting

**Email not sending?**
```
1. Kill dev server (Ctrl+C)
2. Check .env.local: cat .env.local
3. Verify EMAIL_PASSWORD is correct
4. Re-start: npm run dev
5. Try again
```

**Wrong sender address?**
```
Check EMAIL_FROM in .env.local
It should match EMAIL_USER (usually)
```

**Database errors?**
```
Run: npx prisma migrate dev --name add_email_notifications
Then: npx prisma studio
```

**Module not found?**
```
npm install
npm run dev
```

---

## 📧 Email Headers to Check

When email arrives, right-click → "View Message Details" or "View Source"

**Look for:**
```
From: <your-email@gmail.com>
To: <recipient@gmail.com>
Subject: Crime Report Submitted Successfully - Report ID: REP-XXX
Content-Type: text/html
Date: [timestamp]
```

If any missing → Email service issue

---

## 🎓 Common Questions

**Q: How long does email take to arrive?**
A: Usually 2-5 seconds. If more, check logs.

**Q: Will test emails go to spam?**
A: Sometimes. Add sender to contacts to prevent.

**Q: Can I test with different email providers?**
A: Yes! Change EMAIL_PROVIDER in .env.local (gmail, outlook, custom)

**Q: What's an app-specific password?**
A: 16-character password from Google for less secure apps. Get it: https://myaccount.google.com/security

**Q: Can I test without real email?**
A: Use Mailtrap.io (free) - captures all emails for testing

---

## ✨ You're Testing Correctly If:

✅ You can run `npm run dev` without errors
✅ You can submit a report without errors  
✅ Email arrives in inbox within 5 seconds
✅ Email has correct Report ID
✅ No errors in terminal logs
✅ Prisma Studio shows userEmail populated
✅ Prisma Studio shows emailSent = true

**If all ✅ = System is WORKING! 🎉**

---

## 📞 Need Help?

1. **Quick test:** `npx ts-node test-email.ts`
2. **Check logs:** `npm run dev` (watch terminal)
3. **Read guide:** `EMAIL_CONFIGURATION.md`
4. **Full testing:** `TESTING_EMAIL_NOTIFICATIONS.md`
5. **Troubleshoot:** `EMAIL_CONFIGURATION.md` → Troubleshooting section

---

**Pro Tip: Use Tip #3 (Watch server logs) - it shows everything in real-time!**
