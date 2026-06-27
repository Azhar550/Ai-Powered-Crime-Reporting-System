import nodemailer, { Transporter } from "nodemailer";

// Email transporter configuration
let transporter: Transporter | null = null;

/**
 * Initialize email transporter
 * Supports Gmail, Outlook, and custom SMTP servers
 */
function getTransporter(): Transporter {
  if (transporter) {
    return transporter;
  }

  const emailProvider = process.env.EMAIL_PROVIDER || "gmail";

  if (emailProvider === "gmail") {
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD, // Use app-specific password for Gmail
      },
    });
  } else if (emailProvider === "outlook") {
    transporter = nodemailer.createTransport({
      host: "smtp-mail.outlook.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });
  } else if (emailProvider === "custom") {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || "587", 10),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });
  } else {
    // Default fallback
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });
  }

  return transporter;
}

/**
 * Email template for report confirmation
 */
function getReportConfirmationTemplate(
  userName: string,
  reportId: string,
  title: string,
  description: string,
  type: string
): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9; border-radius: 8px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0; text-align: center; }
        .content { background: white; padding: 20px; }
        .status-badge { display: inline-block; background: #ffc107; color: #333; padding: 8px 12px; border-radius: 4px; font-weight: bold; margin: 10px 0; }
        .report-details { background: #f0f0f0; padding: 15px; border-left: 4px solid #667eea; margin: 15px 0; }
        .detail-item { margin: 10px 0; }
        .label { font-weight: bold; color: #667eea; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
        .track-button { display: inline-block; background: #667eea; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px; margin-top: 15px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Crime Report Submitted Successfully</h1>
        </div>
        <div class="content">
          <p>Dear <strong>${userName}</strong>,</p>
          <p>Thank you for submitting your crime report. Your report has been received and assigned the following ID:</p>
          
          <div class="report-details">
            <div class="detail-item">
              <span class="label">Report ID:</span> ${reportId}
            </div>
            <div class="detail-item">
              <span class="label">Title:</span> ${title}
            </div>
            <div class="detail-item">
              <span class="label">Type:</span> ${type}
            </div>
            <div class="detail-item">
              <span class="label">Status:</span>
              <div class="status-badge">PENDING</div>
            </div>
            <div class="detail-item">
              <span class="label">Description:</span>
              <p>${description}</p>
            </div>
          </div>

          <p>We will review your report shortly and keep you updated on the status. You will receive email notifications for any updates to your report.</p>
          
          <p><strong>Please keep your Report ID (${reportId}) safe for future reference.</strong></p>

          <p>Best regards,<br>Crime Report Team</p>
        </div>
        <div class="footer">
          <p>This is an automated email. Please do not reply directly to this email.</p>
          <p>&copy; 2025 Crime Report Application. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

/**
 * Email template for status updates
 */
function getStatusUpdateTemplate(
  userName: string,
  reportId: string,
  title: string,
  oldStatus: string,
  newStatus: string
): string {
  const statusColors: Record<string, string> = {
    PENDING: "#ffc107",
    IN_PROGRESS: "#17a2b8",
    RESOLVED: "#28a745",
    DISMISSED: "#dc3545",
  };

  const statusMessages: Record<string, string> = {
    PENDING: "Your report is pending review by our team.",
    IN_PROGRESS: "Your report is currently being investigated.",
    RESOLVED: "Your report has been resolved. Thank you for your contribution to community safety.",
    DISMISSED: "Your report was reviewed and dismissed. If you have concerns, please contact support.",
  };

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9; border-radius: 8px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0; text-align: center; }
        .content { background: white; padding: 20px; }
        .alert { padding: 15px; border-radius: 4px; margin: 15px 0; }
        .alert-info { background: #e7f3ff; border-left: 4px solid #2196F3; color: #0c5aa0; }
        .status-change { display: flex; align-items: center; gap: 15px; margin: 20px 0; padding: 15px; background: #f0f0f0; border-radius: 4px; }
        .status-badge { display: inline-block; padding: 10px 15px; border-radius: 4px; color: white; font-weight: bold; text-align: center; min-width: 100px; }
        .arrow { font-size: 24px; color: #667eea; }
        .report-details { background: #f0f0f0; padding: 15px; border-left: 4px solid #667eea; margin: 15px 0; }
        .detail-item { margin: 10px 0; }
        .label { font-weight: bold; color: #667eea; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Report Status Update</h1>
        </div>
        <div class="content">
          <p>Dear <strong>${userName}</strong>,</p>
          <p>Your crime report has been updated. Please see the details below:</p>

          <div class="report-details">
            <div class="detail-item">
              <span class="label">Report ID:</span> ${reportId}
            </div>
            <div class="detail-item">
              <span class="label">Title:</span> ${title}
            </div>
          </div>

          <div class="status-change">
            <span class="status-badge" style="background-color: ${statusColors[oldStatus]}">${oldStatus}</span>
            <span class="arrow">→</span>
            <span class="status-badge" style="background-color: ${statusColors[newStatus]}">${newStatus}</span>
          </div>

          <div class="alert alert-info">
            <strong>Status Information:</strong>
            <p>${statusMessages[newStatus]}</p>
          </div>

          <p>If you have any questions or concerns regarding your report, please don&apos;t hesitate to contact our support team.</p>

          <p>Best regards,<br>Crime Report Team</p>
        </div>
        <div class="footer">
          <p>This is an automated email. Please do not reply directly to this email.</p>
          <p>&copy; 2025 Crime Report Application. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

/**
 * Send report confirmation email
 */
export async function sendReportConfirmationEmail(
  email: string,
  userName: string,
  reportId: string,
  title: string,
  description: string,
  type: string
): Promise<boolean> {
  try {
    const trans = getTransporter();

    const mailOptions = {
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
      to: email,
      subject: `Crime Report Submitted Successfully - Report ID: ${reportId}`,
      html: getReportConfirmationTemplate(userName, reportId, title, description, type),
    };

    await trans.sendMail(mailOptions);
    console.log(`Confirmation email sent to ${email}`);
    return true;
  } catch (error: unknown) {
    const err = error as Error;
    console.error("Error sending confirmation email:", err.message);
    return false;
  }
}

/**
 * Send report status update email
 */
export async function sendStatusUpdateEmail(
  email: string,
  userName: string,
  reportId: string,
  title: string,
  oldStatus: string,
  newStatus: string
): Promise<boolean> {
  try {
    const trans = getTransporter();

    const mailOptions = {
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
      to: email,
      subject: `Crime Report Status Updated - Report ID: ${reportId}`,
      html: getStatusUpdateTemplate(userName, reportId, title, oldStatus, newStatus),
    };

    await trans.sendMail(mailOptions);
    console.log(`Status update email sent to ${email}`);
    return true;
  } catch (error: unknown) {
    const err = error as Error;
    console.error("Error sending status update email:", err.message);
    return false;
  }
}

/**
 * Test email configuration
 */
export async function testEmailConfiguration(): Promise<boolean> {
  try {
    const trans = getTransporter();
    await trans.verify();
    console.log("Email configuration verified successfully");
    return true;
  } catch (error: unknown) {
    const err = error as Error;
    console.error("Email configuration error:", err.message);
    return false;
  }
}
