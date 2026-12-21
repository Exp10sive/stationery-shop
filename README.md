# Stationery-Shop API

Учебный backend-проект интернет-магазина канцелярских товаров, демонстрирующий взаимодействие веб-приложения на **Node.js (Express)** с реляционной базой данных **PostgreSQL** через ORM **Sequelize**, контейнеризацию в **Docker** и автоматическое документирование REST API с помощью **Swagger (OpenAPI 3.0)**.

База данных проекта включает **13 связанных таблиц** (`productgroups`, `goods`, `warehouses`, `customers`, `orders`, `orderitems`, `employees`, `suppliers`, `supplies`, `supplyitems`, `stocks`, `pricelists`, `payments`) с именованием столбцов в формате `snake_case`.

![Stationery-Shop DB schema](db-schema.png)

## Инструкции по установке

Для запуска проекта потребуются установленные **Docker Desktop** и **Git**.

1. Клонируйте репозиторий:
```bash
git clone [https://github.com/Exp10sive/stationery-shop.git](https://github.com/Exp10sive/stationery-shop.git)
cd stationery-shop
```

2. Убедитесь, что в корне проекта настроен файл `.env` с параметрами подключения к PostgreSQL и портами приложения (`NODE_LOCAL_PORT=6868`, `NODE_DOCKER_PORT=8080`).

3. Соберите и запустите контейнеры:
```bash
docker compose up -d --build
```

4. Для локальной установки зависимостей Node.js (при необходимости):
```bash
cd trade-app
npm install
```

## Использование

После запуска контейнеров API доступно по адресу `http://localhost:6868`.

### Примеры запросов

* Получить список всех товаров:
```bash
curl -X GET http://localhost:6868/api/goods
```

* Получить постраничный список товаров (`page` и `size`):
```bash
curl -X GET "http://localhost:6868/api/goods/paged?page=1&size=5"
```

* Создать новую категорию товаров:
```bash
curl -X POST http://localhost:6868/api/productgroups \
  -H "Content-Type: application/json" \
  -d '{"name": "Письменные принадлежности", "description": "Ручки, карандаши, маркеры"}'
```

* Получить заказы конкретного клиента (пользовательский SQL-запрос):
```bash
curl -X GET http://localhost:6868/api/orders/by-customer/1
```

### Остановка контейнеров
```bash
docker compose down
```

## Документация

Интерактивная документация ко всем методам API и схемам данных доступна в **Swagger UI** после запуска приложения:

* **Swagger UI:** `http://localhost:6868/api-docs/`

В документации описаны стандартные CRUD-операции для всех 13 сущностей, постраничная выгрузка `/api/goods/paged`, а также пользовательские маршруты фильтрации (`/by-group`, `/by-producer`, `/by-customer`, `/by-status`, `/by-warehouse`, `/by-order`).

## Вклад

Если вы хотите предложить улучшения:
1. Сделайте Fork репозитория.
2. Создайте ветку для новой функциональности (`git checkout -b feature/my-feature`).
3. Зафиксируйте изменения (`git commit -m "Add my feature"`).
4. Отправьте ветку (`git push origin feature/my-feature`) и откройте Pull Request.

## Лицензия

Проект распространяется под лицензией **ISC** в рамках учебного курса по базам данных.

## Контактная информация

* **Автор:** Сейтмеметов Арслан (группа И-2-25)
* **GitHub:** [https://github.com/Exp10sive/stationery-shop](https://github.com/Exp10sive/stationery-shop)

## Благодарности

Проект построен с использованием открытых библиотек и инструментов: **Node.js**, **Express**, **Sequelize**, **PostgreSQL**, **Docker**, **swagger-ui-express** и **swagger-jsdoc**.