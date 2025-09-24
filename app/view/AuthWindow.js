Ext.define('App.view.AuthWindow', {
    extend: 'Ext.window.Window',
    xtype: 'authwindow',

    title: 'Авторизация',
    width: 320,
    closable: false,
    autoShow: true,
    modal: true,
    layout: 'fit',
    background: '#f0f0f0',
    
    
// форма авторизации
    items: [{
        xtype: 'form',
        bodyPadding: 12,
        defaults: {
            xtype: 'textfield',
            anchor: '100%',
            allowBlank: false
        },
        items: [
            { name: 'login', fieldLabel: 'Логин' },
            { inputType: 'password', name: 'password', fieldLabel: 'Пароль' }
        ],
        buttons: [{
            text: 'Войти',
            formBind: true,
            handler: function (btn) {
                const form = btn.up('form').getForm();
                const values = form.getValues();
                // условие для авторизации
                if (values.login === 'admin' && values.password === 'padmin') {
                    btn.up('window').close();
                    Ext.create('App.view.Dashboard');
                } else {
                    Ext.Msg.alert('Неверный логин или пароль');
                }
            }
        }]
    }]
});
