# The site's image: built on Node, run as the standalone server on a distroless base with no shell, as its non-root
# user. The same bases as Catalyst-One, pinned by digest. Nothing in it is a secret.
# SITE_URL is fixed when the image is built; SIGN_IN_URL is read when the server starts.
FROM node:24-bookworm@sha256:64af3819f9275802414d7cdc38c27e9d82bd564dec4d4da87d008255d36c63b4 AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts
COPY . .
ARG SITE_URL=http://localhost:8080
ENV SITE_URL=$SITE_URL NEXT_TELEMETRY_DISABLED=1
RUN npx next build

FROM gcr.io/distroless/nodejs24-debian12:nonroot@sha256:14d42e2511532589a7c7e01a753667a74fcc96266e137e8125006b87b0c32d0a
WORKDIR /app
COPY --from=build --chown=nonroot:nonroot /app/.next/standalone ./
COPY --from=build --chown=nonroot:nonroot /app/.next/static ./.next/static
COPY --from=build --chown=nonroot:nonroot /app/public ./public
ENV NODE_ENV=production PORT=8080 HOSTNAME=0.0.0.0
USER nonroot
EXPOSE 8080
CMD ["server.js"]
