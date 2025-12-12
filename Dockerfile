FROM node:20-alpine AS development

# Set environment variables
ARG VITE_API_BASE_URL="your api base url"
ARG VITE_API_VERSION="v1"
ARG VITE_API_TIMEOUT="30000"

ENV VITE_API_BASE_URL=$VITE_API_BASE_URL
ENV VITE_API_VERSION=$VITE_API_VERSION
ENV VITE_API_TIMEOUT=$VITE_API_TIMEOUT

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