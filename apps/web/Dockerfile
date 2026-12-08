FROM node:22.13.0-alpine AS build

WORKDIR /repo

# API deps (web imports a shared schema from apps/api)
COPY apps/api/package.json apps/api/package-lock.json apps/api/
RUN cd apps/api && npm ci

# Web deps
COPY apps/web/package.json apps/web/package-lock.json apps/web/
RUN cd apps/web && npm ci

# Sources needed for the build
COPY apps/api/src/validators apps/api/src/validators
COPY apps/web apps/web

ARG VITE_API_BASE_URL=http://localhost:3000
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL

RUN cd apps/web && npm run build

FROM nginx:1.27-alpine
COPY apps/web/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /repo/apps/web/dist /usr/share/nginx/html
EXPOSE 80
