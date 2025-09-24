Ext.define('App.store.ProductsStore', {
    extend: 'Ext.data.Store',
    alias: 'store.productsstore',

    fields: ['id', 'name', 'description', 'price', 'quantity'],

    data: [     // список товаров
        { id: 0, name: 'Мышь', description: 'Беспроводная', price: 1000, quantity: 10 },
        { id: 1, name: 'Ноутбук', description: 'Эпл', price: 50000, quantity: 2},
        { id: 2, name: 'Монитор', description: '27 дюймов', price: 15000, quantity: 0 },
        { id: 3, name: 'Клавиатура', description: 'Механическая проводная', price: 5000, quantity: 5 },
    ]
});
