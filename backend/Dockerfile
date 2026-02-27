FROM node:18-alpine

WORKDIR /app/backend

COPY package.json package-lock.json ./

RUN npm ci

COPY . .

EXPOSE 5000 5001

CMD ["npm", "run", "dev"]
