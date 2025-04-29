---
draft: true
title: "Введение в тестирование в Dart"
subtitle: "Основы unit-тестирования для разработчиков Dart"
description: "Подробное руководство по настройке и использованию инструментов тестирования в Dart: от базовых unit-тестов до мокирования и лучших практик"
date: "15/05/2025"
author: "andron13"
category: "dart"
level: "intermediate"
contentType: "lesson"
tags: ["dart", "testing", "unit-tests", "mockito", "tdd"]
weight: 985
slug: "dart-unit-testing-basics"
images: test.webp
---

# Введение в тестирование в Dart

## Содержание

- [Введение](#введение)
- [Настройка окружения](#настройка-окружения)
- [Unit-тестирование](#unit-тестирование)
- [Структура теста](#структура-теста)
- [Тестовые функции и утверждения](#тестовые-функции-и-утверждения)
- [Группировка тестов](#группировка-тестов)
- [Запуск тестов](#запуск-тестов)
- [Мокирование](#мокирование)
- [Лучшие практики](#лучшие-практики)
- [Домашнее задание](#домашнее-задание)
- [Заключение](#заключение)

## Введение

Тестирование является важной частью разработки программного обеспечения, и Dart предоставляет простые и эффективные инструменты для написания надежных тестов. В этой статье мы сосредоточимся на основах unit-тестирования в Dart, которое является фундаментом для обеспечения качества кода.

Unit-тесты проверяют работу отдельных компонентов (функций, методов или классов) в изоляции от остальной системы. Они помогают выявить ошибки на ранних стадиях разработки, улучшить дизайн кода и обеспечить его надежность.

## Настройка окружения

Для начала работы с тестированием в Dart нужно добавить пакет `test` в зависимости проекта. Откройте файл `pubspec.yaml` и добавьте:

```yaml
dev_dependencies:
  test: ^1.24.0
```

После добавления зависимости выполните команду для её установки:

```bash
dart pub get
```

## Unit-тестирование

### Структура теста

В Dart тесты обычно организуются в отдельные файлы, которые располагаются в директории `test/`. Имена файлов должны заканчиваться на `_test.dart`, например: `calculator_test.dart`.

Простой тест имеет такую структуру:

```dart
import 'package:test/test.dart';
import 'package:your_package/calculator.dart';

void main() {
  test('addition works correctly', () {
    final calculator = Calculator();
    expect(calculator.add(2, 3), equals(5));
  });
}
```

### Тестовые функции и утверждения

Основными строительными блоками тестов в Dart являются:

1. **`test()`** - функция для определения отдельного теста
2. **`expect()`** - функция для проверки ожидаемого результата
3. **`setUp()`** и **`tearDown()`** - функции для подготовки и очистки перед/после тестов

Пример использования `setUp()` и `tearDown()`:

```dart
import 'package:test/test.dart';
import 'package:your_package/calculator.dart';

void main() {
  late Calculator calculator;

  setUp(() {
    // Выполняется перед каждым тестом
    calculator = Calculator();
  });

  tearDown(() {
    // Выполняется после каждого теста
    // Здесь можно освободить ресурсы
  });

  test('addition works correctly', () {
    expect(calculator.add(2, 3), equals(5));
  });

  test('subtraction works correctly', () {
    expect(calculator.subtract(5, 2), equals(3));
  });
}
```

### Группировка тестов

Для логической организации тестов используется функция `group()`:

```dart
import 'package:test/test.dart';
import 'package:your_package/calculator.dart';

void main() {
  group('Calculator', () {
    late Calculator calculator;

    setUp(() {
      calculator = Calculator();
    });

    test('addition works correctly', () {
      expect(calculator.add(2, 3), equals(5));
    });

    test('subtraction works correctly', () {
      expect(calculator.subtract(5, 2), equals(3));
    });

    test('multiplication works correctly', () {
      expect(calculator.multiply(2, 3), equals(6));
    });

    test('division works correctly', () {
      expect(calculator.divide(6, 2), equals(3));
    });

    test('division by zero throws exception', () {
      expect(() => calculator.divide(6, 0), throwsA(isA<ArgumentError>()));
    });
  });
}
```

### Запуск тестов

Для запуска всех тестов используйте команду:

```bash
dart test
```

Для запуска конкретного файла с тестами:

```bash
dart test test/calculator_test.dart
```

Для запуска определенного теста по имени:

```bash
dart test -n "addition works correctly"
```

## Мокирование

При тестировании часто требуется имитировать поведение внешних зависимостей. Для этого в Dart используется пакет `mockito` или встроенный механизм `fake`.

### Простой пример использования fake

```dart
class FakeHttpClient implements HttpClient {
  @override
  Future<String> get(String url) async {
    // Возвращаем заранее подготовленные данные вместо реального HTTP-запроса
    return '{"id": 1, "name": "Test User"}';
  }
}

void main() {
  test('UserService должен правильно парсить данные пользователя', () {
    final fakeClient = FakeHttpClient();
    final userService = UserService(httpClient: fakeClient);

    userService.getUser(1).then((user) {
      expect(user.id, equals(1));
      expect(user.name, equals('Test User'));
    });
  });
}
```

### Использование mockito

Добавьте зависимость в `pubspec.yaml`:

```yaml
dev_dependencies:
  mockito: ^5.4.0
  build_runner: ^2.4.0
```

Создайте файл с моком:

```dart
import 'package:mockito/annotations.dart';
import 'package:your_app/data/http_client.dart';

@GenerateMocks([HttpClient])
void main() {}
```

Запустите генерацию моков:

```bash
dart run build_runner build
```

Используйте мок в тесте:

```dart
import 'package:mockito/mockito.dart';
import 'package:test/test.dart';
import 'package:your_app/data/user_service.dart';
import 'http_client_mock.mocks.dart';

void main() {
  test('UserService правильно обрабатывает успешный ответ', () async {
    final mockClient = MockHttpClient();
    when(mockClient.get(any)).thenAnswer((_) async => '{"id": 1, "name": "Test User"}');

    final userService = UserService(httpClient: mockClient);
    final user = await userService.getUser(1);

    expect(user.id, equals(1));
    expect(user.name, equals('Test User'));
    verify(mockClient.get(any)).called(1);
  });
}
```

## Лучшие практики

1. **Принцип AAA (Arrange-Act-Assert)**: структурируйте тесты по принципу "подготовка-действие-проверка".

2. **Изолированные тесты**: каждый тест должен быть независим от других.

3. **Описательные имена тестов**: давайте тестам информативные имена, которые описывают, что тестируется и ожидаемый результат.

4. **Тестируйте граничные условия**: проверяйте крайние случаи и исключения.

5. **Покрытие кода**: используйте инструменты для анализа покрытия кода:

   ```bash
   dart test --coverage
   ```

6. **Простые тесты**: пишите небольшие и понятные тесты, тестирующие одну функциональность.

7. **Раннее тестирование**: начинайте писать тесты на ранних этапах разработки.

## Заключение

Unit-тестирование в Dart - это простой и эффективный способ обеспечить качество вашего кода. Пакет `test` предоставляет все необходимые инструменты для написания понятных и надежных тестов. Начните с тестирования критических компонентов вашего приложения, и со временем увеличивайте покрытие кода тестами.

Регулярно запускайте тесты во время разработки, чтобы быстро выявлять и исправлять ошибки. С практикой написание тестов станет естественной частью вашего процесса разработки, что приведет к более качественному и надежному коду.

## Домашнее задание

### Домашнее задание по тестированию в Dart

**1. Тестирование класса Calculator**

**Задача:** Напишите тесты для класса `Calculator`, который имеет методы для основных арифметических операций.

```dart
class Calculator {
  double add(double a, double b) => a + b;
  double subtract(double a, double b) => a - b;
  double multiply(double a, double b) => a * b;
  double divide(double a, double b) {
    if (b == 0) throw ArgumentError('Cannot divide by zero');
    return a / b;
  }
}
```

**Примеры тестов:**

```dart
test('Calculator.add correctly sums two positive numbers', () {
  final calculator = Calculator();
  expect(calculator.add(5, 3), equals(8));
});

test('Calculator.divide throws ArgumentError when dividing by zero', () {
  final calculator = Calculator();
  expect(() => calculator.divide(5, 0), throwsA(isA<ArgumentError>()));
});
```

---

**2. Тестирование с использованием setUp и tearDown**

**Задача:** Напишите группу тестов для класса `StringUtils` с использованием `setUp` и `tearDown`.

```dart
class StringUtils {
  String reverse(String input) => input.split('').reversed.join();
  bool isPalindrome(String input) => input == reverse(input);
  String capitalize(String input) => input.isEmpty ? ''
    : input[0].toUpperCase() + input.substring(1).toLowerCase();
}
```

---

**3. Тестирование функций с параметрами**

**Задача:** Используйте параметризованные тесты для проверки работы функции `isPrime`.

```dart
bool isPrime(int n) {
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 == 0 || n % 3 == 0) return false;

  int i = 5;
  while (i * i <= n) {
    if (n % i == 0 || n % (i + 2) == 0) return false;
    i += 6;
  }
  return true;
}
```
