FROM node:22-alpine

WORKDIR /app

# Copy package config
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Expose backend port
EXPOSE 3000

# Run in development mode
CMD ["npm", "run", "start:dev"]
