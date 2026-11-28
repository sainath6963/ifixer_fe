FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

ARG VITE_APP_NAME=Rich Culture
ARG VITE_API_BASE_URL=/api/v1
ARG VITE_SHOP_PHONE=
ARG VITE_SHOP_WHATSAPP=
ARG VITE_SHOP_ADDRESS=
ARG VITE_SHOP_MAP_URL=
ENV VITE_APP_NAME=${VITE_APP_NAME}
ENV VITE_API_BASE_URL=${VITE_API_BASE_URL}
ENV VITE_SHOP_PHONE=${VITE_SHOP_PHONE}
ENV VITE_SHOP_WHATSAPP=${VITE_SHOP_WHATSAPP}
ENV VITE_SHOP_ADDRESS=${VITE_SHOP_ADDRESS}
ENV VITE_SHOP_MAP_URL=${VITE_SHOP_MAP_URL}

RUN npm run build

FROM nginx:1.29-alpine AS runtime

ENV BACKEND_ORIGIN=backend:4000
ENV NGINX_ENVSUBST_FILTER=^BACKEND_ORIGIN$

RUN mkdir -p /etc/nginx/snippets
COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY nginx/security-headers.conf /etc/nginx/snippets/rich-culture-security-headers.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/ >/dev/null || exit 1
