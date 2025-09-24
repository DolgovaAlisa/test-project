Ext.define('App.view.ProductForm', {
    extend: 'Ext.window.Window',
    xtype: 'productform',

    title: 'Карточка товара',
    width: 400,
    modal: true,
    layout: 'fit',

    record: null,
    // форма карточки товара
    items: [{
        xtype: 'form',
        bodyPadding: 10,
        defaults: {
            anchor: '100%',
            allowBlank: false
        },
        items: [
            { xtype: 'displayfield', name: 'id', fieldLabel: 'ID' },
            { xtype: 'displayfield', name: 'name', fieldLabel: 'Имя' },
            { xtype: 'displayfield', name: 'description', fieldLabel: 'Описание' },
            { xtype: 'numberfield', name: 'price', fieldLabel: 'Цена', minValue: 0, decimalPrecision: 2 },
            { xtype: 'numberfield', name: 'quantity', fieldLabel: 'Кол-во', minValue: 0, allowDecimals: false }
        ],
        buttons: [{
            text: 'Сохранить',
            handler: function (btn) {
                const win = btn.up('window');
                const form = btn.up('form').getForm();
                if (form.isValid() && win.record) {
                    win.record.set(form.getValues());
                    Ext.Msg.alert('Сохранено', 'Изменения успешно сохранены');
                    win.close();
                }
            }
        }, {
            text: 'Отмена',
            handler: function (btn) {
                btn.up('window').close();
            }
        }]
    }],
    // при открытии окна загружаются данные товара
    listeners: {
        beforeshow: function (win) {
            if (win.record) {
                win.down('form').getForm().setValues(win.record.getData());
            }
        }
    }
});
