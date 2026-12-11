FROM php:8.3-cli
RUN apt-get update && apt-get install -y \
    git unzip libzip-dev libpng-dev libonig-dev \
    && docker-php-ext-install pdo pdo_mysql zip mbstring
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer
WORKDIR /var/www/html
# Không COPY source — source được mount từ host qua volume
# Chỉ cần composer install khi container khởi động (nếu vendor chưa có)
CMD ["sh", "-c", "[ -d vendor ] || composer install; php artisan serve --host=0.0.0.0 --port=8000"]