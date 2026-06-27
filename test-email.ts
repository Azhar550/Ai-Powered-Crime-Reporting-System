#!/usr/bin/env node

/**
 * Email Notification Testing Script
 * Run: npm run test:email
 * 
 * This script helps you verify if email notifications are working
 */

import { testEmailConfiguration } from "./lib/email.js";
import prisma from "./lib/prisma.js";

const colors = {
  reset: "\x1b[0m",
  bright: "\x1b[1m",
  green: "\x1b[32m",
  red: "\x1b[31m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  cyan: "\x1b[36m",
};

function log(message: string, color: keyof typeof colors = "reset") {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function section(title: string) {
  console.log("\n");
  log(`${"=".repeat(60)}`, "cyan");
  log(`  ${title}`, "bright");
  log(`${"=".repeat(60)}`, "cyan");
}

async function checkEnvironment() {
  section("1️⃣  Checking Environment Variables");

  const checks = [
    { name: "EMAIL_PROVIDER", value: process.env.EMAIL_PROVIDER },
    { name: "EMAIL_USER", value: process.env.EMAIL_USER },
    { name: "EMAIL_PASSWORD", value: process.env.EMAIL_PASSWORD ? "***" : "NOT SET" },
    { name: "EMAIL_FROM", value: process.env.EMAIL_FROM },
  ];

  let allSet = true;
  checks.forEach(({ name, value }) => {
    if (value && value !== "NOT SET") {
      log(`  ✅ ${name}: ${value}`, "green");
    } else {
      log(`  ❌ ${name}: NOT SET`, "red");
      allSet = false;
    }
  });

  if (!allSet) {
    log("\n  ⚠️  Some variables are not set!", "yellow");
    log("  Add them to .env.local:", "yellow");
    log("  EMAIL_PROVIDER=gmail", "yellow");
    log("  EMAIL_USER=your-email@gmail.com", "yellow");
    log("  EMAIL_PASSWORD=your-app-password", "yellow");
    log("  EMAIL_FROM=your-email@gmail.com", "yellow");
    return false;
  }

  return true;
}

async function checkEmailService() {
  section("2️⃣  Testing Email Service Configuration");

  try {
    log("  Testing email service...", "blue");
    const result = await testEmailConfiguration();

    if (result) {
      log("  ✅ Email service is configured correctly!", "green");
      log(`  Provider: ${process.env.EMAIL_PROVIDER}`, "green");
      log(`  User: ${process.env.EMAIL_USER}`, "green");
      return true;
    } else {
      log("  ❌ Email service configuration failed!", "red");
      log("  Please check your credentials:", "yellow");
      log("  - For Gmail: Use app-specific password, not your account password", "yellow");
      log("  - Verify EMAIL_USER and EMAIL_PASSWORD are correct", "yellow");
      return false;
    }
  } catch (error) {
    const err = error as Error;
    log(`  ❌ Error: ${err.message}`, "red");
    return false;
  }
}

async function checkDatabase() {
  section("3️⃣  Checking Database");

  try {
    log("  Checking database connection...", "blue");

    // Try to count reports
    const reportCount = await prisma.report.count();
    log(`  ✅ Database connected successfully!`, "green");
    log(`  Total reports in database: ${reportCount}`, "green");

    // Check for reports with email
    const reportsWithEmail = await prisma.report.count({
      where: { userEmail: { not: "" } },
    });
    log(`  Reports with email: ${reportsWithEmail}`, "green");

    // Check for sent confirmations
    const sentEmails = await prisma.report.count({
      where: { emailSent: true },
    });
    log(`  Reports with confirmation email sent: ${sentEmails}`, "green");

    // Check for status update emails
    const withStatusUpdates = await prisma.report.count({
      where: { statusEmailsSent: { not: {} } },
    });
    log(`  Reports with status update emails: ${withStatusUpdates}`, "green");

    return true;
  } catch (error) {
    const err = error as Error;
    log(`  ❌ Database error: ${err.message}`, "red");
    log("  Have you run the migration?", "yellow");
    log("  Run: npx prisma migrate dev --name add_email_notifications", "yellow");
    return false;
  }
}

async function checkRecentReports() {
  section("4️⃣  Checking Recent Reports");

  try {
    const recentReports = await prisma.report.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        reportId: true,
        userEmail: true,
        emailSent: true,
        status: true,
        createdAt: true,
      },
    });

    if (recentReports.length === 0) {
      log("  ℹ️  No reports found in database", "yellow");
      log("  Submit a test report to start testing", "yellow");
      return true;
    }

    log(`  Found ${recentReports.length} recent reports:\n`, "green");
    recentReports.forEach((report, index) => {
      log(`  Report ${index + 1}:`, "bright");
      log(`    ID: ${report.reportId}`, "cyan");
      log(`    Email: ${report.userEmail || "NOT SET"}`, report.userEmail ? "green" : "red");
      log(`    Confirmation Sent: ${report.emailSent ? "✅" : "❌"}`, report.emailSent ? "green" : "red");
      log(`    Status: ${report.status}`, "cyan");
      log(`    Created: ${new Date(report.createdAt).toLocaleString()}`, "cyan");
      if (index < recentReports.length - 1) log("  ", "reset");
    });

    return true;
  } catch (error) {
    const err = error as Error;
    log(`  ❌ Error: ${err.message}`, "red");
    return false;
  }
}

async function showNextSteps() {
  section("📋 Next Steps");

  log("  To test email notifications:", "blue");
  log("", "reset");
  log("  1. Start the dev server:", "cyan");
  log("     npm run dev", "bright");
  log("", "reset");
  log("  2. Go to: http://localhost:3000/auth/signup", "cyan");
  log("     Create a test account with your email", "bright");
  log("", "reset");
  log("  3. Go to: http://localhost:3000/submit-report", "cyan");
  log("     Submit a test crime report", "bright");
  log("", "reset");
  log("  4. Check your email inbox:", "cyan");
  log("     Look for confirmation email from Crime Report App", "bright");
  log("", "reset");
  log("  5. Update report status (if admin):", "cyan");
  log("     Change report status to see status update email", "bright");
  log("", "reset");
}

async function main() {
  console.clear();
  log("📧 EMAIL NOTIFICATION TESTING", "bright");
  log("================================", "cyan");

  try {
    // Run checks
    const envOk = await checkEnvironment();
    if (!envOk) {
      section("❌ Configuration Issue");
      log("  Please set up environment variables before continuing", "red");
      process.exit(1);
    }

    const emailOk = await checkEmailService();
    if (!emailOk) {
      section("❌ Email Service Issue");
      log("  Email service is not working", "red");
      process.exit(1);
    }

    const dbOk = await checkDatabase();
    if (!dbOk) {
      section("❌ Database Issue");
      log("  Run: npx prisma migrate dev --name add_email_notifications", "yellow");
      process.exit(1);
    }

    await checkRecentReports();
    await showNextSteps();

    section("✅ System Status");
    log("  All checks passed! Email notifications are ready.", "green");
    log("", "reset");
  } catch (error) {
    const err = error as Error;
    section("❌ Unexpected Error");
    log(`  ${err.message}`, "red");
    process.exit(1);
  }
}

main();
