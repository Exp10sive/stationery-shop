module.exports = (db) => {
  // Группа товаров: родительская / дочерняя группа
  if (db.productGroup) {
    db.productGroup.belongsTo(db.productGroup, {
      foreignKey: "parentGroupId"
    });
    db.productGroup.hasMany(db.productGroup, {
      foreignKey: "parentGroupId"
    });
  }

  // Товар <-> Группа товаров
  if (db.goods && db.productGroup) {
    db.goods.belongsTo(db.productGroup, {
      foreignKey: "productGroupId"
    });
    db.productGroup.hasMany(db.goods, {
      foreignKey: "productGroupId"
    });
  }

  // Клиент <-> Заказ
  if (db.customer && db.order) {
    db.customer.hasMany(db.order, {
      foreignKey: "customerId"
    });
    db.order.belongsTo(db.customer, {
      foreignKey: "customerId"
    });
  }

  // Сотрудник <-> Заказ
  if (db.employee && db.order) {
    db.employee.hasMany(db.order, {
      foreignKey: "employeeId"
    });
    db.order.belongsTo(db.employee, {
      foreignKey: "employeeId"
    });
  }

  // Заказ <-> Позиция заказа
  if (db.order && db.orderItem) {
    db.order.hasMany(db.orderItem, {
      foreignKey: "orderId"
    });
    db.orderItem.belongsTo(db.order, {
      foreignKey: "orderId"
    });
  }

  // Товар <-> Позиция заказа
  if (db.goods && db.orderItem) {
    db.goods.hasMany(db.orderItem, {
      foreignKey: "goodsId"
    });
    db.orderItem.belongsTo(db.goods, {
      foreignKey: "goodsId"
    });
  }

  // Поставщик <-> Поставка
  if (db.supplier && db.supply) {
    db.supplier.hasMany(db.supply, {
      foreignKey: "supplierId"
    });
    db.supply.belongsTo(db.supplier, {
      foreignKey: "supplierId"
    });
  }

  // Склад <-> Поставка
  if (db.warehouse && db.supply) {
    db.warehouse.hasMany(db.supply, {
      foreignKey: "warehouseId"
    });
    db.supply.belongsTo(db.warehouse, {
      foreignKey: "warehouseId"
    });
  }

  // Поставка <-> Позиция поставки
  if (db.supply && db.supplyItem) {
    db.supply.hasMany(db.supplyItem, {
      foreignKey: "supplyId"
    });
    db.supplyItem.belongsTo(db.supply, {
      foreignKey: "supplyId"
    });
  }

  // Товар <-> Позиция поставки
  if (db.goods && db.supplyItem) {
    db.goods.hasMany(db.supplyItem, {
      foreignKey: "goodsId"
    });
    db.supplyItem.belongsTo(db.goods, {
      foreignKey: "goodsId"
    });
  }

  // Товар <-> Остаток на складе
  if (db.goods && db.stock) {
    db.goods.hasMany(db.stock, {
      foreignKey: "goodsId"
    });
    db.stock.belongsTo(db.goods, {
      foreignKey: "goodsId"
    });
  }

  // Склад <-> Остаток на складе
  if (db.warehouse && db.stock) {
    db.warehouse.hasMany(db.stock, {
      foreignKey: "warehouseId"
    });
    db.stock.belongsTo(db.warehouse, {
      foreignKey: "warehouseId"
    });
  }

  // Товар <-> Список цен
  if (db.goods && db.priceList) {
    db.goods.hasMany(db.priceList, {
      foreignKey: "goodsId"
    });
    db.priceList.belongsTo(db.goods, {
      foreignKey: "goodsId"
    });
  }

  // Заказ <-> Оплата
  if (db.order && db.payment) {
    db.order.hasMany(db.payment, {
      foreignKey: "orderId"
    });
    db.payment.belongsTo(db.order, {
      foreignKey: "orderId"
    });
  }
};