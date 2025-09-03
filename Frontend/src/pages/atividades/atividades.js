var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Component, NgZone } from '@angular/core';
import { NavController, NavParams, Events } from 'ionic-angular';
import { ServiceProvider } from '../../providers/service-provider';
var AtividadesPage = (function () {
    function AtividadesPage(navCtrl, navParams, service, zone, events) {
        this.navCtrl = navCtrl;
        this.navParams = navParams;
        this.service = service;
        this.zone = zone;
        this.events = events;
        this[43] = ry6;
        this.isMD = false;
        this.tipoPagina = "atividades";
        this.b = "1";
        this.p3Ativo = false;
    }
    ;
    AtividadesPage.prototype.logEvent = function (event, x) {
        console.log(event);
        console.log("antes");
        console.log(x);
        x = !(x);
        console.log("depois");
        console.log(x);
        console.log(this.b);
    };
    AtividadesPage.prototype.updateItem = function (i_p, i_a) {
        var n_prj = (i_p);
        var n_atv = (i_a);
        console.log(n_prj + "    " + n_atv);
        console.log(this.atvProj["listaProjetos"][n_prj]["NomeProjeto"]);
    };
    AtividadesPage.prototype.ngOnInit = function () {
        console.log('ngOnInit AtividadesPage');
        this.getListaAtividadesProjeto();
    };
    AtividadesPage.prototype.getListaAtividadesProjeto = function () {
        var _this = this;
        this.service.getListaAtividadesPro(1).subscribe(function (data) { return _this.atvProj = data; }, function (dataO) { return _this.atvProj_original = dataO; }, function (err) { return console.log(err); });
    };
    AtividadesPage.prototype.navToPage2 = function (event, it) {
        it = !it;
        console.log(it);
    };
    AtividadesPage.prototype.icone = function (idAtividade) {
        if (idAtividade == 1) {
            return "md-clipboard";
        }
        if (idAtividade == 2) {
            return "md-done-all";
        }
        if (idAtividade == 3) {
            return "md-flash";
        }
        if (idAtividade == 4) {
            return "ios-paper";
        }
        if (idAtividade == 5) {
            return "ios-school";
        }
        if (idAtividade == 6) {
            return "build";
        }
        if (idAtividade == 7) {
            return "ios-car";
        }
    };
    AtividadesPage.prototype.getCor = function () {
        if (this.p1Ativo) {
            return "green";
        }
        else {
            return "red";
        }
    };
    AtividadesPage.prototype.ionViewDidLoad = function () {
        console.log('ionViewDidLoad AtividadesPage');
        this.getListaAtividadesProjeto();
    };
    return AtividadesPage;
}());
AtividadesPage = __decorate([
    Component({
        selector: 'page-atividades',
        templateUrl: 'atividades.html'
    }),
    __metadata("design:paramtypes", [NavController,
        NavParams,
        ServiceProvider,
        NgZone,
        Events])
], AtividadesPage);
export { AtividadesPage };
//# sourceMappingURL=atividades.js.map