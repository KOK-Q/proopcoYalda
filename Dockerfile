# syntax=docker/dockerfile:1

# ── deps: install node_modules from the lockfile ──
FROM node:22-alpine AS deps
RUN apk add --no-cache libc6-compat && corepack enable
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN --mount=type=cache,id=pnpm,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile

# ── builder: produce the standalone Next.js output ──
FROM node:22-alpine AS builder
RUN corepack enable
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# NEXT_PUBLIC_* values are inlined into the client bundle at build time
ARG NEXT_PUBLIC_OTP_LENGTH=5
ARG NEXT_PUBLIC_OTP_RESEND_SECONDS=120
ARG NEXT_PUBLIC_PHONE_PATTERN=^09\\d{9}$
ARG NEXT_PUBLIC_DASHBOARD_URL=https://proop.co/user
ENV NEXT_PUBLIC_OTP_LENGTH=$NEXT_PUBLIC_OTP_LENGTH \
    NEXT_PUBLIC_OTP_RESEND_SECONDS=$NEXT_PUBLIC_OTP_RESEND_SECONDS \
    NEXT_PUBLIC_PHONE_PATTERN=$NEXT_PUBLIC_PHONE_PATTERN \
    NEXT_PUBLIC_DASHBOARD_URL=$NEXT_PUBLIC_DASHBOARD_URL \
    NEXT_TELEMETRY_DISABLED=1

RUN pnpm build

# ── runner: minimal runtime image ──
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs

COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
