# Use official Node.js 18 image as base
FROM node:18

# Set working directory inside the container
WORKDIR /usr/src/app

# Copy package.json to container's working directory
COPY package.json ./

# Install dependencies inside container
RUN npm install

# Copy all project files into container
COPY . .

# Expose port 5000 to allow external access
EXPOSE 5000

# Command to start the server
CMD ["npm", "start"]
