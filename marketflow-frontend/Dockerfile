FROM node:22-alpine

WORKDIR /app

# Copy package config
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Expose Vite dev port
EXPOSE 5173

# Run in development mode with host flag so it's accessible from the host
CMD ["npm", "run", "dev", "--", "--host"]
