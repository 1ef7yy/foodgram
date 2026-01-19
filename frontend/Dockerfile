FROM node:18-alpine as builder

WORKDIR /app

COPY package*.json ./

RUN npm install --legacy-peer-deps && npm install ajv@^8.12.0 --save

COPY . .

RUN npm run build

FROM nginx:1.25-alpine

WORKDIR /app

COPY --from=builder /app/build /app/result_build/

CMD ["sh", "-c", "sleep infinity"]
