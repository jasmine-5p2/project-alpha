# Base image with Node.js
FROM node:18

# Set working directory inside container
WORKDIR /app

# Copy only package files first (for better caching)
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy rest of the backend source code
COPY . .

# Expose the backend port
EXPOSE 3000

# Start the backend
CMD ["node", "app.js"]
