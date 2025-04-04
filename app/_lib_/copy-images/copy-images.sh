#!/bin/bash

# Функция для рекурсивного копирования изображений
copy_article_images() {
    local content_src_dir="$1"
    local public_images_dir="$2"

    # Массив расширений изображений
    local image_extensions=(".jpg" ".jpeg" ".png" ".gif" ".webp" ".svg")

    # Рекурсивный обход директорий
    find "$content_src_dir" -type f -name "*.md" | while read -r md_file; do
        # Получаем директорию статьи
        article_dir=$(dirname "$md_file")

        # Извлекаем slug из md файла
        slug=$(grep "^slug:" "$md_file" | head -n 1 | cut -d ':' -f 2 | xargs)

        # Пропускаем, если slug не найден
        if [ -z "$slug" ]; then
            echo "No slug found in $md_file"
            continue
        fi

        # Переменная для отслеживания наличия изображений
        has_images=false

        # Проверяем наличие изображений перед созданием директории
        for ext in "${image_extensions[@]}"; do
            if find "$article_dir" -maxdepth 1 -type f -name "*$ext" | grep -q .; then
                has_images=true
                break
            fi
        done

        # Создаем директорию для изображений только если есть изображения
        if [ "$has_images" = true ]; then
            target_images_dir="$public_images_dir/$slug"
            mkdir -p "$target_images_dir"
            echo "Created directory: $target_images_dir"

            # Копируем изображения
            for ext in "${image_extensions[@]}"; do
                find "$article_dir" -maxdepth 1 -type f -name "*$ext" | while read -r image; do
                    filename=$(basename "$image")
                    target_path="$target_images_dir/$filename"

                    # Копируем только если файл не существует
                    if [ ! -f "$target_path" ]; then
                        cp "$image" "$target_path"
                        echo "Copied: $filename to $target_path"
                    else
                        echo "Skipped: $filename already exists"
                    fi
                done
            done
        else
            echo "No images found for $slug, skipping directory creation"
        fi
    done
}

# Пути по умолчанию
#CONTENT_SRC_DIR="../../../__content_src"
#PUBLIC_IMAGES_DIR="../../../public/images"

CONTENT_SRC_DIR="__content_src"
PUBLIC_IMAGES_DIR="public/images"

# Запуск функции
copy_article_images "$CONTENT_SRC_DIR" "$PUBLIC_IMAGES_DIR"
