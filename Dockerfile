FROM node:18-alpine

WORKDIR /app

COPY package.json package-lock.json ./

# Install with legacy peer deps flag
RUN npm install --legacy-peer-deps

COPY . .

RUN npm run build

EXPOSE 3600

CMD ["npm", "start"]