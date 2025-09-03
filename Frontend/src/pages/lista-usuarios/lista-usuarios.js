var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Component } from '@angular/core';
import { NavController, NavParams } from 'ionic-angular';
import { AlertController } from 'ionic-angular';
import { ServiceProvider } from '../../providers/service-provider';
var ListaUsuariosPage = (function () {
    function ListaUsuariosPage(navCtrl, navParams, alertCtrl, service) {
        this.navCtrl = navCtrl;
        this.navParams = navParams;
        this.alertCtrl = alertCtrl;
        this.service = service;
    }
    ListaUsuariosPage.prototype.ionViewDidLoad = function () {
        console.log('ionViewDidLoad ListaUsuariosPage');
    };
    ListaUsuariosPage.prototype.getListaUsuarios = function () {
        var _this = this;
        this.service.get().subscribe(function (data) { return _this.users = data; }, function (err) { return console.log(err); });
    };
    ListaUsuariosPage.prototype.ngOnInit = function () {
        this.getListaUsuarios();
    };
    ListaUsuariosPage.prototype.doPrompt = function () {
        var _this = this;
        var prompt = this.alertCtrl.create({
            title: 'Login',
            message: "Entre com seu usuário e senha",
            inputs: [
                {
                    name: 'usuario',
                    placeholder: 'Usuário'
                },
                {
                    name: 'senha',
                    placeholder: 'Senha',
                    type: 'password'
                }
            ],
            buttons: [
                {
                    text: 'Cancelar',
                    handler: function (data) {
                        console.log('Cancel clicado');
                    }
                },
                {
                    text: 'Entrar',
                    handler: function (data) {
                        console.log('Entrar clicado');
                        console.log(data);
                        _this.postDados(data);
                    }
                }
            ]
        });
        prompt.present();
    };
    ListaUsuariosPage.prototype.postDados = function (req) {
        this.service.postData(req)
            .subscribe(function (data) { return console.log("DATA:" + data + "  |||  U: " + data.usuario + " |   S: " + data.senha); }, function (err) { return console.log(err); });
        this.getListaUsuarios();
    };
    return ListaUsuariosPage;
}());
ListaUsuariosPage = __decorate([
    Component({
        selector: 'page-lista-usuarios',
        templateUrl: 'lista-usuarios.html'
    }),
    __metadata("design:paramtypes", [NavController,
        NavParams,
        AlertController,
        ServiceProvider])
], ListaUsuariosPage);
export { ListaUsuariosPage };
//# sourceMappingURL=lista-usuarios.js.map