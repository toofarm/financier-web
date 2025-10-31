FROM node:alpine

# Create monorepo structure
# package.json references file:../../packages/shared
# So we need: /workspace/apps/web and /workspace/packages/shared
WORKDIR /workspace

# Copy shared package first (needed for local dependency)
COPY packages/shared/package.json ./packages/shared/
COPY packages/shared/package-lock.json ./packages/shared/

# Copy web app package files
COPY apps/web/package.json ./apps/web/
COPY apps/web/package-lock.json ./apps/web/

# Install dependencies from web app directory
WORKDIR /workspace/apps/web
RUN npm install --prefer-offline --no-audit

# Copy source code (we're at /workspace/apps/web, so copy to current directory)
WORKDIR /workspace
COPY apps/web ./apps/web/
COPY packages/shared ./packages/shared/

# Build the shared package first (from monorepo root)
WORKDIR /workspace
RUN cd packages/shared && npm run build

# Build the web app
WORKDIR /workspace/apps/web
RUN npm run build

# Expose port
EXPOSE 3000

# Start the application
WORKDIR /workspace/apps/web
CMD ["npm", "start"]
