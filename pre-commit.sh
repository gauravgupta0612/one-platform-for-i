#!/usr/bin/env sh
# Git pre-commit hook (optional)
# Place in .git/hooks/pre-commit and chmod +x

# ESLint
npm run lint > /dev/null 2>&1
if [ $? -ne 0 ]; then
  echo "❌ Linting failed. Fix errors before committing."
  exit 1
fi

echo "✅ Pre-commit checks passed"
exit 0
