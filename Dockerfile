# Build Stage
FROM node:20-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production Stage
FROM node:20-slim
WORKDIR /app
RUN npm install -g serve
COPY --from=build /app/dist ./dist

# Port from environment variable or default to 8080 as requested
ENV PORT=8080
EXPOSE $PORT

# Run the app using 'serve' on the specified PORT
CMD ["sh", "-c", "serve -s dist -l $PORT"]
