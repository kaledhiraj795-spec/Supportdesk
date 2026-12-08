FROM node:22.13.0-alpine

WORKDIR /app
RUN chown node:node /app
USER node

COPY --chown=node:node package.json package-lock.json ./
RUN npm ci

COPY --chown=node:node prisma ./prisma
COPY --chown=node:node prisma7.config.ts tsconfig.json ./
COPY --chown=node:node src ./src

RUN npx prisma generate

EXPOSE 3000
CMD ["sh", "-c", "npx prisma migrate deploy && npm start"]
