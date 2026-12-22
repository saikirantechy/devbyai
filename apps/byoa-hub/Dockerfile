FROM node:22-slim AS base
WORKDIR /app
COPY dist ./dist
ENV NODE_ENV=production
ENV PORT=8080
EXPOSE 8080
CMD ["node", "dist/server.js"]
