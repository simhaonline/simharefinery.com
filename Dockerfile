# ==============================================================================
# Simha Precious Metals — Multi-Stage Production Containerization
# Build Stage: Node 22 Alpine | Runtime Stage: Nginx Unprivileged Alpine
# ==============================================================================

# ----- STAGE 1: Dependency Installation & Deterministic Build -----
FROM node:22-alpine AS builder

WORKDIR /app

# Optimize build cache layers
COPY package*.json ./
RUN npm ci

# Copy project source files
COPY . .

# Compile optimized static bundle
RUN npm run build

# ----- STAGE 2: High-Performance Hardened Web Server -----
FROM nginxinc/nginx-unprivileged:alpine AS runner

# Copy custom enterprise Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy compiled static assets from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose non-privileged HTTP port
EXPOSE 8080

# Health check probe for orchestrators (Kubernetes / ECS / Nomad)
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:8080/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
