# Amazon Clone — Node.js App (CI/CD demo)

## Project goals
- Provide a lightweight Node.js "Amazon clone" backend used for a CI/CD → EKS pipeline demo.
- Be compatible with Jenkins pipelines, Docker builds, SonarQube scans, and Kubernetes deployment.
- Include health endpoint for monitoring.

## Tech stack
- Node.js (Express)
- Docker (containerization)
- Helm / Kubernetes (deployment in later stages)

## How to run locally
1. `npm install`
2. `npm start`
3. Visit http://localhost:3000

## How to run in Docker
1. `docker build -t YOUR_DOCKERHUB_USER/amazon-clone:local .`
2. `docker run -p 3000:3000 YOUR_DOCKERHUB_USER/amazon-clone:local`
