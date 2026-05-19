FROM python:3.11-slim

# Install dependencies
RUN apt-get update && apt-get install -y \
    nodejs \
    npm \
    nginx \
    supervisor \
    gettext-base \
    && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Install backend requirements with increased timeout and retries
# Use the repo root requirements.txt (was previously pointing to backend/req)
COPY requirements.txt backend_req.txt
RUN pip install --no-cache-dir --timeout=300 --retries=5 -r backend_req.txt
RUN pip install gunicorn

# Copy backend code
COPY backend/ .

# Copy tts_v6.2 for scheduling modules
COPY tts_v6.2/ /tts_v6.2

# Set DJANGO_SETTINGS_MODULE (migrations and collectstatic will run at startup)
ENV DJANGO_SETTINGS_MODULE=timetable_project.settings

# Install frontend dependencies and build
COPY frontend/ frontend/
WORKDIR /app/frontend
RUN npm install
RUN npm run build
RUN ls -la dist/

# Copy built frontend files to static location
RUN mkdir -p /app/static/frontend && cp -r dist/* /app/static/frontend/ && echo "=== Frontend files copied ===" && ls -laR /app/static/frontend/

# Go back to root
WORKDIR /app

# Copy nginx config template
COPY nginx.conf /etc/nginx/nginx.conf.template

# Copy supervisor config
COPY supervisord.conf /etc/supervisor/conf.d/supervisord.conf

# Create startup script to substitute PORT variable and run migrations/collectstatic at runtime
RUN echo '#!/bin/bash' > /start.sh && \
    echo 'set -e' >> /start.sh && \
    echo 'export PORT=${PORT:-8080}' >> /start.sh && \
    echo 'sed "s/\${PORT}/$PORT/g" /etc/nginx/nginx.conf.template > /etc/nginx/nginx.conf' >> /start.sh && \
    echo 'echo "Running migrations..."' >> /start.sh && \
    echo 'python manage.py migrate --noinput || true' >> /start.sh && \
    echo 'echo "Collecting static files..."' >> /start.sh && \
    echo 'python manage.py collectstatic --noinput || true' >> /start.sh && \
    echo 'exec /usr/bin/supervisord -c /etc/supervisor/conf.d/supervisord.conf' >> /start.sh && \
    chmod +x /start.sh

# Verify frontend files are in place (keep checks but do not fail the build)
RUN echo "=== Verifying /app/static/frontend contents ===" && ls -laR /app/static/frontend/ || echo "NOTICE: frontend static not present at build-time"
RUN echo "=== Testing if index.html exists ===" && if [ -f /app/static/frontend/index.html ]; then echo "index.html found!"; else echo "NOTICE: index.html NOT FOUND at build-time"; fi

# Expose port (will be overridden by Render's PORT env var)
EXPOSE 8080

# Start via script that sets up PORT variable
CMD ["/start.sh"]