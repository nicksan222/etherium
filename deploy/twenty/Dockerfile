# The Twenty server that Vercel runs, for both the web container and the worker.
# The version must match `twenty-sdk` in apps/twenty/package.json.
FROM twentycrm/twenty:v2.75.0@sha256:9f3ee89cc9c002ac83a2d71e08dd7b2574b26ca5fed6fe197a02e665c4180653

# Migrations take over a minute and the web container starts often, so they run by hand.
# See README.md.
ENV DISABLE_DB_MIGRATIONS=true \
    DISABLE_CRON_JOBS_REGISTRATION=true \
    NODE_PORT=3000

# Queues this app does not use. Each one costs CPU and Redis connections, and both are scarce on
# the free plans.
ENV WORKER_EXCLUDED_QUEUES=access-group-queue,ai-queue,ai-stream-queue,billing-queue,campaign-engagement-queue,campaign-queue,campaign-send-queue,lambda-management-queue,web-push-queue,workspace-data-export-queue,workspace-destroy-queue
