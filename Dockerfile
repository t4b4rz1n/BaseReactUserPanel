FROM node:20-alpine AS development

# Set environment variables
ARG VITE_API_BASE_URL="https://api.tabarzin.com/api"
ARG VITE_API_VERSION="v1"
ARG VITE_API_TIMEOUT="30000"
ARG VITE_DOCKER_WORKER="https://api.tabarzin.com/s3/workers/v1/tabarzin_worker.docker.zip"
ARG VITE_WINDOWS_WORKER="https://api.tabarzin.com/s3/workers/v1/tabarzin_worker.windows.zip"
ARG VITE_LINUX_WORKER="https://s3.tabarzin.com/tabarzin/workers/v1/tabarzin_worker.linux.zip"
ARG VITE_API_ALLOWED_ORIGIN= "https://admin.tabarzin.com"

ENV VITE_API_BASE_URL=$VITE_API_BASE_URL
ENV VITE_API_VERSION=$VITE_API_VERSION
ENV VITE_API_TIMEOUT=$VITE_API_TIMEOUT
ENV VITE_DOCKER_WORKER=$VITE_DOCKER_WORKER
ENV VITE_WINDOWS_WORKER=$VITE_WINDOWS_WORKER
ENV VITE_LINUX_WORKER=$VITE_LINUX_WORKER
ENV VITE_API_ALLOWED_ORIGIN=$VITE_API_ALLOWED_ORIGIN

# Add a work directory
WORKDIR /app

# Cache and Install dependencies
# It's more efficient to copy only package files first
COPY package*.json ./
RUN npm install --force

# Copy the rest of the application files
COPY . .

# Build the application
RUN npm run build

# This section appears to be for a development server, which might not be what you want for a final image.
# If you are creating a production image, you would typically use a multi-stage build and a different CMD.
# However, to keep it consistent with your original file:

# Expose port
EXPOSE 3000

# Start the app
CMD [ "npm", "run", "serve" ]