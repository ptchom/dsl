---
draft: true
title: "Чтение файлов в Dart"
subtitle: "Простейшие способы работы с файлами"
description: "Руководство по базовым методам чтения файлов в Dart с примерами кода и пояснениями"
date: "23/03/2025"
author: "andron13"
category: "dart"
level: "intermediate"
nodetype: "article"
tags: [file, io, dart, чтение файлов, ввод-вывод]
weight: 850
slug: file-reading-intro
images: file-reading-intro.png
---

## Введение

Чтение файлов — важная часть работы с данными в любом языке программирования. В Dart для этого используется библиотека `dart:io`. В этой статье мы рассмотрим основные методы чтения файлов с работающими примерами кода.

## 📂 Чтение всего файла в строку

Для простого чтения небольших текстовых файлов можно использовать `readAsString()`, который загружает весь файл в строку:

```dart
import 'dart:io';

void main() async {
  var file = File('example.txt');

  if (await file.exists()) {
    String contents = await file.readAsString();
    print('Содержимое файла:\n$contents');
  } else {
    print('Файл не найден');
  }
}
```

### Как это работает?

1. Создаётся объект `File` с указанием пути к файлу.
2. Проверяется существование файла (`await file.exists()`).
3. Читается содержимое файла (`await file.readAsString()`).
4. Выводится результат в консоль.

**Пример:** Допустим, у нас есть файл `notes.txt` с текстом "Привет, мир!". Код выше выведет:

```
Содержимое файла:
Привет, мир!
```

📌 **Важно!** Этот метод подходит только для небольших файлов, так как загружает всё содержимое в память.

---

## 📄 Построчное чтение файла

Если файл большой, лучше читать его построчно, используя `openRead()` и `LineSplitter()`:

```dart
import 'dart:io';
import 'dart:convert';

void main() async {
  var file = File('example.txt');

  if (await file.exists()) {
    Stream<String> lines = file.openRead()
        .transform(utf8.decoder)
        .transform(LineSplitter());

    await for (var line in lines) {
      print('Строка: $line');
    }
  } else {
    print('Файл не найден');
  }
}
```

### Разбор кода:

- `file.openRead()` — открывает поток для чтения файла.
- `utf8.decoder` — преобразует байты в текст.
- `LineSplitter()` — разбивает текст на строки.
- `await for` — позволяет обрабатывать строки по одной.

**Пример:** Если файл `example.txt` содержит:

```
Первая строка
Вторая строка
Третья строка
```

То результат будет:

```
Строка: Первая строка
Строка: Вторая строка
Строка: Третья строка
```

Этот метод удобен для обработки больших файлов без загрузки всего содержимого в память.

---

## 📊 Чтение бинарных данных

Для работы с бинарными файлами можно использовать `readAsBytes()`:

```dart
import 'dart:io';

void main() async {
  var file = File('image.png');

  if (await file.exists()) {
    List<int> bytes = await file.readAsBytes();
    print('Размер файла: ${bytes.length} байт');
    print('Первые 10 байт: ${bytes.sublist(0, 10)}');
  } else {
    print('Файл не найден');
  }
}
```

### Как это работает?

1. `readAsBytes()` читает файл как массив байтов.
2. Мы можем узнать размер файла и работать с его содержимым как с обычным списком.

**Пример:** При чтении изображения код выше может вывести:

```
Размер файла: 24680 байт
Первые 10 байт: [137, 80, 78, 71, 13, 10, 26, 10, 0, 0]
```

---

## 📁 Чтение списка файлов в директории

Чтобы получить список файлов и папок в директории, используем `Directory.list()`:

```dart
import 'dart:io';

void main() async {
  var directory = Directory.current;

  print('Список файлов и папок в директории: ${directory.path}');

  await for (var entity in directory.list()) {
    String type = entity is Directory ? "Папка" : "Файл";
    print('$type: ${entity.path}');
  }
}
```

### Как это работает?

1. `Directory.current` получает текущую директорию.
2. `directory.list()` возвращает поток файлов и папок.
3. Используем `await for` для перебора элементов и определяем их тип.

**Пример:** Если у вас в текущей директории есть файлы и папки, вывод будет примерно таким:

```
Список файлов и папок в директории: /Users/username/projects
Файл: /Users/username/projects/main.dart
Папка: /Users/username/projects/images
Файл: /Users/username/projects/pubspec.yaml
```

---

## 📝 Чтение файла по частям

Если файл очень большой, можно читать его по частям определенного размера:

```dart
import 'dart:io';

void main() async {
  var file = File('large_file.txt');

  if (await file.exists()) {
    RandomAccessFile raf = await file.open(mode: FileMode.read);

    // Размер буфера - 1024 байта
    List<int> buffer = List<int>.filled(1024, 0);
    int bytesRead;
    int totalRead = 0;

    // Читаем файл блоками по 1024 байта
    while ((bytesRead = await raf.readInto(buffer)) > 0) {
      totalRead += bytesRead;
      print('Прочитано $bytesRead байт, всего: $totalRead байт');

      // Здесь можно обрабатывать прочитанные данные
      // Например, преобразовать в строку:
      // String chunk = utf8.decode(buffer.sublist(0, bytesRead));
    }

    await raf.close();
  } else {
    print('Файл не найден');
  }
}
```

### Как это работает?

1. Открываем файл с помощью `open()` для получения `RandomAccessFile`.
2. Создаем буфер фиксированного размера.
3. Читаем данные в буфер с помощью `readInto()`.
4. Обрабатываем каждый блок данных.
5. Закрываем файл.

Этот метод идеален для больших файлов, когда нужно контролировать использование памяти.

---

## Заключение

Мы рассмотрели основные способы чтения файлов в Dart:

- `readAsString()` для быстрого чтения небольших текстовых файлов.
- `openRead()` для построчного чтения больших файлов.
- `readAsBytes()` для работы с бинарными данными.
- `Directory.list()` для работы с папками.
- `RandomAccessFile` для чтения файлов по частям.

Выбирайте подходящий метод в зависимости от размера файла и задачи. Для небольших текстовых файлов подойдёт `readAsString()`, а для больших - построчное чтение или чтение по частям. 🚀

## Дополнительные советы

- Всегда проверяйте существование файла перед чтением с помощью `file.exists()`.
- Используйте `try-catch` для обработки ошибок при работе с файлами.
- Для работы с файлами в Flutter не забудьте настроить права доступа.
- Помните про асинхронные операции - всегда используйте `async/await` при работе с файлами.

### Рекурсивный обход файловой системы

```dart
import 'dart:io';

void listFilesRecursively(String path, [int depth = 0]) {
  var directory = Directory(path);

  if (!directory.existsSync()) {
    print('Директория не существует: $path');
    return;
  }

  String indent = '  ' * depth;

  try {
    for (var entity in directory.listSync()) {
      if (entity is File) {
        print('$indent${entity.path.split('/').last} (файл)');
      } else if (entity is Directory) {
        print('$indent${entity.path.split('/').last}/ (директория)');
        listFilesRecursively(entity.path, depth + 1);
      }
    }
  } catch (e) {
    print('Ошибка при чтении директории: $e');
  }
}
```
