var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Component, ViewChild } from '@angular/core';
import { Nav, Platform } from 'ionic-angular';
// import { StatusBar, Splashscreen } from 'ionic-native';
import { StatusBar } from '@ionic-native/status-bar';
import { SplashScreen } from '@ionic-native/splash-screen';
import { HomePage } from '../pages/home/home';
import { ListaUsuariosPage } from '../pages/lista-usuarios/lista-usuarios';
import { AtividadesPage } from '../pages/atividades/atividades';
import { CadastroProjetosPage } from '../pages/cadastro-projetos/cadastro-projetos';
var MyApp = (function () {
    function MyApp(platform) {
        this.rootPage = HomePage;
        this.isPC = false;
        platform.ready().then(function () {
            StatusBar.styleDefault();
            Splashscreen.hide();
        });
        this.pages = [
            { title: 'HomePage', component: HomePage },
            { title: 'Lista de Usuários', component: ListaUsuariosPage },
            { title: 'Cadastro de Projetos', component: CadastroProjetosPage },
            { title: 'Atividades', component: AtividadesPage }
        ];
        if (platform.is('core')) {
            this.isPC = true;
            console.log("I'm an core device!");
        }
    }
    MyApp.prototype.openPage = function (page) {
        this.nav.setRoot(page.component);
    };
    return MyApp;
}());
__decorate([
    ViewChild(Nav),
    __metadata("design:type", Nav)
], MyApp.prototype, "nav", void 0);
MyApp = __decorate([
    Component({
        templateUrl: 'app.html'
    }),
    __metadata("design:paramtypes", [Platform])
], MyApp);
export { MyApp };
//# sourceMappingURL=app.component.js.map