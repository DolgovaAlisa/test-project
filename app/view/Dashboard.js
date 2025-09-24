Ext.define('App.view.Dashboard', {
    extend: 'Ext.window.Window',
    xtype: 'dashboard',

    requires: [
        'App.view.ProductsTab'
    ],
    title: 'Главное окно',
    width: 800,
    height: 600,
    layout: 'border',
    closable: false,
    maximizable: true,
    autoShow: true,
    // верхняя панель с кнопками
    items: [{
        region: 'north',
        xtype: 'toolbar',
        items: [{
            text: 'Товары',
            handler: function (btn) {
                const tabPanel = btn.up('window').down('#tabs');
                tabPanel.add({
                    xtype: 'productstab',
                    closable: true,
                    title: 'Товары'
                }).show();
            }
        }, '->', {
            text: 'Выход',
            handler: function (btn) {
                btn.up('window').close();
                Ext.create('App.view.AuthWindow');
            }
        }]
    }, {
        region: 'center',
        xtype: 'tabpanel',
        itemId: 'tabs'
    }]
});
