# Email Notifications Database Migration

This file documents the database migration needed for email notifications.

## Running the Migration

```bash
npx prisma migrate dev --name add_email_notifications
```

## Migration SQL (for reference)

```sql
ALTER TABLE "Report" ADD COLUMN "userId" INTEGER;
ALTER TABLE "Report" ADD COLUMN "userEmail" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Report" ADD COLUMN "emailSent" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "Report" ADD COLUMN "statusEmailsSent" JSONB NOT NULL DEFAULT '{}';

CREATE INDEX "Report_userId_idx" ON "Report"("userId");
CREATE INDEX "Report_userEmail_idx" ON "Report"("userEmail");

ALTER TABLE "Report" ADD CONSTRAINT "Report_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
```

## Post-Migration Steps

After running the migration:

1. All existing reports will have empty `userEmail` values
2. Consider backfilling this data from your records if possible
3. New reports created after the migration will have emails automatically captured
4. Email notifications will begin immediately


