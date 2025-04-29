---
draft: true
title: "Полиморфизм"
subtitle: "Гибкое проектирование и переиспользование кода"
description: "Подробное руководство по использованию полиморфизма в Dart для создания гибких и расширяемых приложений"
date: "30/04/2025"
author: "andron13"
category: "dart"
level: "intermediate"
contentType: "lesson"
tags: [polymorphism, oop, inheritance, interfaces]
weight: 955
slug: polymorphism
images: polymorphism.webp
---

Полиморфизм (от греч. "много форм") — это один из ключевых принципов ООП, позволяющий использовать объекты разных типов через общий интерфейс. В Dart полиморфизм реализуется тремя основными способами.

## 1. Полиморфизм через наследование (extends)

Самый распространенный способ — использование наследования:

```dart
// Базовый класс
class Animal {
  String name;

  Animal(this.name);

  void makeSound() {
    print('Животное издает звук');
  }
}

// Подклассы с переопределенным поведением
class Dog extends Animal {
  Dog(String name) : super(name);

  @override
  void makeSound() {
    print('$name гавкает');
  }
}

class Cat extends Animal {
  Cat(String name) : super(name);

  @override
  void makeSound() {
    print('$name мяукает');
  }
}

void main() {
  // Использование полиморфизма
  List<Animal> animals = [
    Dog('Барон'),
    Cat('Мурка'),
    Dog('Рекс')
  ];

  // Вызов полиморфных методов
  for (var animal in animals) {
    animal.makeSound(); // Будет вызван соответствующий метод конкретного класса
  }
}
```

## 2. Полиморфизм через интерфейсы (implements)

В Dart любой класс может выступать как интерфейс:

```dart
// Интерфейс
abstract class Drawable {
  void draw();
}

// Реализации интерфейса
class Circle implements Drawable {
  double radius;

  Circle(this.radius);

  @override
  void draw() {
    print('Рисуем круг с радиусом $radius');
  }
}

class Square implements Drawable {
  double side;

  Square(this.side);

  @override
  void draw() {
    print('Рисуем квадрат со стороной $side');
  }
}

void drawShapes(List<Drawable> shapes) {
  for (var shape in shapes) {
    shape.draw(); // Полиморфный вызов
  }
}

void main() {
  var shapes = [
    Circle(5.0),
    Square(4.0),
    Circle(3.0)
  ];

  drawShapes(shapes);
}
```

## 3. Полиморфизм с миксинами (with)

Dart предлагает уникальный механизм миксинов:

```dart
// Определение миксинов
mixin Logger {
  void log(String message) {
    print('LOG: $message');
  }
}

mixin Formatter {
  String format(String text) {
    return "=== $text ===";
  }
}

// Использование миксинов с полиморфизмом
class ConsoleLogger with Logger, Formatter {
  void info(String message) {
    log(format(message));
  }
}

class FileLogger with Logger {
  String fileName;

  FileLogger(this.fileName);

  void info(String message) {
    log('Запись в файл $fileName: $message');
  }
}

void main() {
  var consoleLogger = ConsoleLogger();
  var fileLogger = FileLogger('app.log');

  consoleLogger.info('Приложение запущено');
  fileLogger.info('Приложение запущено');
}
```

## Практический пример: Система платежей

```dart
// Общий интерфейс для всех платежных методов
abstract class PaymentMethod {
  String get name;
  bool processPayment(double amount);
}

// Конкретные реализации
class CreditCardPayment implements PaymentMethod {
  final String cardNumber;

  CreditCardPayment(this.cardNumber);

  @override
  String get name => 'Кредитная карта';

  @override
  bool processPayment(double amount) {
    print('Оплата $amount руб. картой $cardNumber');
    return true;
  }
}

class PayPalPayment implements PaymentMethod {
  final String email;

  PayPalPayment(this.email);

  @override
  String get name => 'PayPal';

  @override
  bool processPayment(double amount) {
    print('Оплата $amount руб. через PayPal ($email)');
    return true;
  }
}

class CryptoPayment implements PaymentMethod {
  final String walletId;

  CryptoPayment(this.walletId);

  @override
  String get name => 'Криптовалюта';

  @override
  bool processPayment(double amount) {
    print('Оплата $amount руб. криптовалютой из кошелька $walletId');
    return true;
  }
}

// Класс, использующий полиморфизм
class Order {
  final double amount;

  Order(this.amount);

  bool checkout(PaymentMethod paymentMethod) {
    print('Оформление заказа на $amount руб.');
    print('Метод оплаты: ${paymentMethod.name}');
    return paymentMethod.processPayment(amount);
  }
}

void main() {
  var order = Order(1250.0);

  // Использование разных платежных методов
  var card = CreditCardPayment('4111 1111 1111 1111');
  var paypal = PayPalPayment('user@example.com');
  var crypto = CryptoPayment('0x71C7656EC7ab88b098defB751B7401B5f6d8976F');

  order.checkout(card);
  print('---');
  order.checkout(paypal);
  print('---');
  order.checkout(crypto);
}
```

## Преимущества полиморфизма в Dart

1. **Гибкость**: код может работать с разными типами объектов через общий интерфейс
2. **Расширяемость**: легко добавлять новые типы без изменения существующего кода
3. **Читаемость**: более ясные и понятные абстракции
4. **Тестируемость**: можно тестировать код с помощью мок-объектов

## Когда использовать разные виды полиморфизма

- **extends**: когда нужно расширить существующую функциональность и унаследовать реализацию
- **implements**: когда нужно только указать, что класс следует определенному контракту
- **with**: когда нужно добавить функциональность без полного наследования

Правильное использование полиморфизма делает ваш код более гибким, поддерживаемым и расширяемым.
