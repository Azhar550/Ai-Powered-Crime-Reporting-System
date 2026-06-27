#!/bin/bash

# Email Notifications Database Migration Script
# This script sets up the database for email notifications

echo "🔄 Running Prisma Migration for Email Notifications..."
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this from the project root."
    exit 1
fi

# Check if Prisma is installed
if ! command -v npx &> /dev/null; then
    echo "❌ Error: npx not found. Please install Node.js and npm."
    exit 1
fi

echo "📦 Installing dependencies..."
npm install

echo ""
echo "🗄️ Running Prisma migration..."
npx prisma migrate dev --name add_email_notifications

echo ""
echo "✅ Migration complete!"
echo ""
echo "📝 Next steps:"
echo "1. Configure email provider in .env.local"
echo "2. See EMAIL_CONFIGURATION.md for detailed setup"
echo "3. Test email sending with a test report"
echo ""
