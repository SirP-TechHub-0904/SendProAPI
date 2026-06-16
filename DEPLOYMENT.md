# SendPro API deployment guide

This API is ready for a low-budget deployment with:

- GitHub for source control
- Render for the Node.js API host
- Neon for PostgreSQL
- S3-compatible storage for uploads

## 1. Push the code to GitHub

1. Create a GitHub repository.
2. Push this project to the repository.
3. Keep your production branch as `main`.

## 2. Create the Neon database

1. Create a Neon project.
2. Copy the Neon connection string.
3. Set it as `DATABASE_URL` in your deployment platform.

## 3. Environment variables

Use the values in `.env.example` as the template.

Required variables:

- `DATABASE_URL`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `APP_URL`
- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `AWS_REGION`
- `AWS_S3_BUCKET_NAME`

Notes:

- `PORT` is usually provided automatically by the hosting platform.
- `APP_URL` should be your deployed API URL, for example `https://your-api.onrender.com`.
- If upload endpoints are used, S3-compatible storage must be configured.

## 4. Production Prisma commands

Use these commands in production:

- `npm run prisma:generate`
- `npm run prisma:deploy`
- `npm run prisma:seed`

Do not use `prisma migrate dev` in production.

## 5. Recommended Render setup

Create a new Web Service from your GitHub repo and use:

- Build command: `npm install ; npm run build`
- Start command: `npm run prisma:deploy ; npm start`

For first deployment only, run seeding once after migrations:

- `npm run prisma:seed`

If you want seeding to be automatic, make sure the seeder stays idempotent and the admin credentials are changed immediately after first login.

## 6. Post-deploy checks

After deployment, verify:

- `/`
- `/docs`
- `/openapi.json`
- authentication endpoints
- upload endpoints

## 7. Security note

The default admin seeder creates a known admin account. Change that password immediately or replace the seed values before going live.