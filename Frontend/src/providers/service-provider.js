var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@angular/core';
import { Http, Headers } from '@angular/http';
import 'rxjs/add/operator/map';
var ServiceProvider = (function () {
    function ServiceProvider(http) {
        this.http = http;
        /* this.api = 'http://automalogica.com:9999/r/'; */
        this.api = 'http://localhost:9999/r/';
        this.isLogged = false;
        this.usuario = 'Renato';
        this.senha = '123';
        console.log('Hello ServiceProvider Provider');
    }
    ServiceProvider.prototype.get = function () {
        var headers = new Headers({ 'Content-Type': 'application/json' });
        return this.http.get(this.api + 'usuario/lista', {
            headers: headers,
            method: "GET"
        }).map(function (res) { return res.json(); });
    };
    ServiceProvider.prototype.postData = function (parans) {
        var headers = new Headers({ 'Content-Type': 'application/json' });
        return this.http.post(this.api + 'usuario/add', parans, {
            headers: headers,
            method: "POST"
        }).map(function (res) { return res.json(); });
    };
    ServiceProvider.prototype.getListaAtividadesPro = function (id) {
        var headers = new Headers({ 'Content-Type': 'application/json' });
        return this.http.post(this.api + 'ap/atividadesDia', '[' + id + ']', {
            headers: headers,
            method: "POST"
        }).map(function (res) { return res.json(); });
    };
    return ServiceProvider;
}());
ServiceProvider = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [Http])
], ServiceProvider);
export { ServiceProvider };
//# sourceMappingURL=service-provider.js.map
