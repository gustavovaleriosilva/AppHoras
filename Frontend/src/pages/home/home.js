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
import { Platform } from 'ionic-angular';
import { NavController } from 'ionic-angular';
import { AlertController } from 'ionic-angular';
import { ServiceProvider } from '../../providers/service-provider';
import { ListaUsuariosPage } from '../lista-usuarios/lista-usuarios';
import { CadastroProjetosPage } from '../cadastro-projetos/cadastro-projetos';
import { AtividadesPage } from '../atividades/atividades';
var HomePage = HomePage_1 = (function () {
    function HomePage(navCtrl, alertCtrl, service, plt) {
        this.navCtrl = navCtrl;
        this.alertCtrl = alertCtrl;
        this.service = service;
        this.plt = plt;
        this.msg = "testes";
        this.todo = {};
        this.isPC = false;
        if (this.plt.is('ios')) {
            this.device = "ios";
            console.log("I'm an iOS device!");
        }
        if (this.plt.is('core')) {
            this.device = "core";
            this.isPC = true;
            console.log("I'm an core device!");
        }
        if (this.plt.is('windows')) {
            this.device = "windows";
            console.log("I'm an windows device!");
        }
        if (this.plt.is('android')) {
            this.device = "android";
            console.log("I'm an android device!");
        }
        this.pages = [
            { title: 'HomePage', component: HomePage_1 },
            { title: 'Lista de Usuários', component: ListaUsuariosPage },
            { title: 'Cadastro de Projetos', component: CadastroProjetosPage },
            { title: 'Atividades', component: AtividadesPage }
        ];
    }
    HomePage.prototype.func = function (i) {
        i = !i;
    };
    HomePage.prototype.ngOnInit = function () {
        console.log("B " + this.service.data);
        console.log("C " + this.users);
        console.log("D " + this.service.get());
    };
    HomePage.prototype.openPage = function (page) {
        this.navCtrl.setRoot(page.component);
    };
    HomePage.prototype.usersPage = function () {
        this.navCtrl.push(ListaUsuariosPage);
    };
    HomePage.prototype.ionViewWillEnter = function () {
        console.log("I'm alive!");
    };
    HomePage.prototype.logForm = function () {
        console.log(this.todo);
    };
    HomePage.prototype.doPrompt = function () {
        var prompt = this.alertCtrl.create({
            title: 'Login',
            message: "Entre com seu usuário e senha",
            inputs: [
                {
                    name: 'username',
                    placeholder: 'Usuário'
                },
                {
                    name: 'password',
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
                    }
                }
            ]
        });
        prompt.present();
    };
    return HomePage;
}());
HomePage = HomePage_1 = __decorate([
    Component({
        selector: 'page-home',
        templateUrl: 'home.html'
    }),
    __metadata("design:paramtypes", [NavController,
        AlertController,
        ServiceProvider,
        Platform])
], HomePage);
export { HomePage };
var HomePage_1;
//# sourceMappingURL=home.js.map