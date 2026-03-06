FROM nginx:1.27-alpine

# Remover configuración por defecto
RUN rm -f /etc/nginx/conf.d/default.conf

# Crear configuración simple (sin SSL) directamente en el Dockerfile
RUN echo 'server { \
  listen 80; \
  server_name _; \
  root /usr/share/nginx/html; \
  index index.html; \
  \
  gzip on; \
  gzip_comp_level 5; \
  gzip_min_length 10240; \
  gzip_vary on; \
  gzip_types text/plain text/css text/javascript application/javascript application/json; \
  \
  location ~* \.(js|css|png|jpg|jpeg|gif|svg|ico|woff2?|ttf|otf)$ { \
    try_files $uri =404; \
    expires 30d; \
    add_header Cache-Control "public, max-age=2592000, immutable"; \
  } \
  \
  location / { \
    try_files $uri $uri/ /index.html; \
  } \
}' > /etc/nginx/conf.d/default.conf

# Copiar contenido estático
COPY dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]