Ext.define('App.view.ProductsTab', {
    extend: 'Ext.panel.Panel',
    xtype: 'productstab',

    requires: [
        'App.store.ProductsStore',
        'App.view.ProductForm'
    ],

    layout: 'fit',
    // таблица с товарами
    items: [{
        xtype: 'grid',
        store: {
            type: 'productsstore'
        },
        columns: [
            { text: 'ID', dataIndex: 'id', width: 50 },
            { text: 'Имя', dataIndex: 'name', flex: 1 },
            { text: 'Описание', dataIndex: 'description', flex: 2 },
            { text: 'Цена', dataIndex: 'price', flex: 1 },
            {
                text: 'Кол-во',
                dataIndex: 'quantity',
                flex: 1,
                renderer: function (value, meta) {
                    if (value === 0) {  // если количество 0, подсвечивается ячейка
                        meta.style = "background-color: #ff0000ff;";
                    }
                    return value;
                }
            }
        ],
        listeners: {
            cellclick: function (grid, td, cellIndex, record) {
                if (cellIndex === 1) { // если кликнули по колонке "Имя", открывается форма редактирования
                    Ext.create('App.view.ProductForm', {
                        record: record
                    }).show();
                }
            }
        },
        tbar: [     // панель с фильтрами
            { xtype: 'textfield', fieldLabel: 'ID', itemId: 'idFilter', labelWidth: 30, listeners: {
                    specialkey: function (field, e) {
                        if (e.getKey() === e.ENTER) {
                            field.up('grid').down('button[text=Фильтровать]').handler(field.up('grid').down('button'));
                        }
                    }
                }
            },
            { xtype: 'textfield', fieldLabel: 'Описание', itemId: 'descFilter', labelWidth: 70, listeners: {
                    specialkey: function (field, e) {
                        if (e.getKey() === e.ENTER) {
                            field.up('grid').down('button[text=Фильтровать]').handler(field.up('grid').down('button'));
                        }
                    }
                }
            },

             {
                text: 'Фильтровать',
                handler: function (btn) {
                    const grid = btn.up('grid');
                    const store = grid.getStore();
                    const idFilter = grid.down('#idFilter').getValue();
                    const descFilter = grid.down('#descFilter').getValue();

                    store.clearFilter();

                    if (idFilter) {     // если введен ID, фильтруем по точному совпадению
                        store.addFilter({
                            property: 'id',
                            value: idFilter,
                            exactMatch: true
                        });
                    }

                    if (descFilter) { // если введено описание, фильтруем по описанию
                        store.addFilter({
                            property: 'description',
                            value: descFilter,
                            anyMatch: true
                        });
                    }
                }
            }
        ]
    }]
});
