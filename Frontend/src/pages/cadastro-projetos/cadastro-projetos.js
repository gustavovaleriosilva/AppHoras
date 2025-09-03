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
var CadastroProjetosPage = (function () {
    function CadastroProjetosPage(navCtrl, navParams) {
        this.navCtrl = navCtrl;
        this.navParams = navParams;
        this.desenvolvimento = true;
        this.taf = true;
        this.tac = true;
        this.treinamento = true;
        this.outros = true;
    }
    CadastroProjetosPage.prototype.ionViewDidLoad = function () {
        console.log('ionViewDidLoad CadastroProjetosPage');
    };
    CadastroProjetosPage.prototype.updateItem = function (item) {
        item = !item;
    };
    CadastroProjetosPage.prototype.getEstilo = function (item) {
        if (item) {
            return "blue";
        }
        else {
            return "gray";
        }
    };
    return CadastroProjetosPage;
}());
CadastroProjetosPage = __decorate([
    Component({
        selector: 'page-cadastro-projetos',
        templateUrl: 'cadastro-projetos.html'
    }),
    __metadata("design:paramtypes", [NavController, NavParams])
], CadastroProjetosPage);
export { CadastroProjetosPage };
//# sourceMappingURL=cadastro-projetos.js.map