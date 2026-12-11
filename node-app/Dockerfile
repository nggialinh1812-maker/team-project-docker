FROM node:26-alpine
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm ci --no-audit --no-fund
COPY . .
EXPOSE 3001
CMD ["npm", "run", "dev"]