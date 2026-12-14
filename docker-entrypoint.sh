#!/bin/sh
# Run tests inside the container's own filesystem, then copy the reports to
# the mounted /reports folder in one go (writing live to bind mounts on some
# host filesystems, e.g. exFAT external drives, causes ENOENT errors).
npx playwright test "$@"
status=$?
if [ -d /reports ]; then
  rm -rf /reports/playwright-report /reports/test-results
  cp -r playwright-report test-results /reports/ 2>/dev/null
  echo "Reports copied to ./reports (open reports/playwright-report/index.html)"
fi
exit $status
