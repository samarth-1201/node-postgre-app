# Runbook: Node.js PostgreSQL API

## 1. Project Overview

This project is a Node.js REST API using Express.js
and PostgreSQL.

The application is containerized using Docker and
Docker Compose.

GitHub Actions provides automated testing, while
Render hosts the application over HTTPS.

## 2. Production Information

Repository:
https://github.com/samarth-1201/node-postgre-app

Live API:
https://node-postgre-app.onrender.com

Hosting Platform:
Render

Database:
Render PostgreSQL

Branch:
main

## 3. API Endpoints

GET /
- Returns application information.

GET /health
- Checks API and PostgreSQL connectivity.

GET /users
- Retrieves users from PostgreSQL.

POST /users
- Creates a new user.

## 4. Local Development

Start the application:

docker compose up --build -d

Check containers:

docker compose ps

View logs:

docker compose logs --tail=50

Stop containers:

docker compose down

Do not use docker compose down -v unless
you intentionally want to remove database volumes.

## 5. Automated Testing

Run tests locally:

npm test

GitHub Actions automatically runs tests when
code is pushed to the main branch.

Check test results in:

GitHub Repository > Actions

## 6. Deployment Procedure

1. Update application code.
2. Run npm test.
3. Commit changes.
4. Push to the main branch.
5. GitHub Actions executes automated tests.
6. Render automatically deploys new commits.
7. Verify the deployment status is Live.
8. Test the health endpoint.

Important:
The current Render auto-deploy configuration
has been verified, but deployment is not
necessarily gated on GitHub Actions passing.

## 7. Environment Variables

Production:

DATABASE_URL
- Internal PostgreSQL connection URL configured
  in Render's Environment settings.

Local Docker:

DB_HOST
DB_USER
DB_PASSWORD
DB_NAME

Never commit credentials or .env files.

## 8. Health Monitoring

Health endpoint:

https://node-postgre-app.onrender.com/health

Expected response:

{
  "status": "ok",
  "database": "connected"
}

HTTP 200 indicates the API and database are reachable.

HTTP 503 indicates a health-check failure.

## 9. Troubleshooting

If the API is unavailable:

1. Check Render deployment status.
2. Review Render service logs.
3. Verify the DATABASE_URL environment variable.
4. Check PostgreSQL availability.
5. Test the /health endpoint.
6. Review recent GitHub commits.

If automated tests fail:

1. Open GitHub Actions.
2. Inspect the failed test job.
3. Reproduce the failure using npm test.
4. Fix the issue and push the correction.

## 10. Rollback Procedure

1. Open the Render dashboard.
2. Select node-postgre-app.
3. Navigate to Deploys.
4. Identify the previous working deployment.
5. Click Rollback.
6. Confirm the rollback.
7. Wait for the deployment to become Live.
8. Verify the root and health endpoints.

Rollback restores application code, not
the previous state of the PostgreSQL database.

## 11. Rollback Test Evidence

Automatic deployment commit:
47c4566

Restored commit:
7a80845

Rollback trigger:
Manual rollback through Render

Rollback deployment duration:
11.1 seconds

Result:
Rollback deployment succeeded.

Post-rollback health check:
status = ok
database = connected

Note:
The root endpoint response should also be
checked to confirm that version 1.1 is absent.

## 12. Security and Operational Notes

- Keep database credentials out of Git.
- Rotate any credentials previously exposed.
- Use Render's internal PostgreSQL connection URL.
- Review logs without exposing secrets.
- Back up important database data before migrations.
- Free-tier services may experience cold starts.
- Check database expiration and retention policies.