var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { NgModule, ErrorHandler } from '@angular/core';
import { IonicApp, IonicModule, IonicErrorHandler } from 'ionic-angular';
import { MyApp } from './app.component';
import { HomePage } from '../pages/home/home';
import { ListaUsuariosPage } from '../pages/lista-usuarios/lista-usuarios';
import { AtividadesPage } from '../pages/atividades/atividades';
import { ProjetosAtivosPage} from '../projetos-ativos/projetos-ativos';
import { CadastroProjetosPage } from '../pages/cadastro-projetos/cadastro-projetos';
import { ServiceProvider } from '../providers/service-provider';
var AppModule = (function () {
    function AppModule() {
    }
    return AppModule;
}());
AppModule = __decorate([
    NgModule({
        declarations: [
            MyApp,
            HomePage,
            AtividadesPage,
            ListaUsuariosPage,
            CadastroProjetosPage,
            ProjetosAtivosPage
        ],
        imports: [
            IonicModule.forRoot(MyApp)
        ],
        bootstrap: [IonicApp],
        entryComponents: [
            MyApp,
            HomePage,
            AtividadesPage,
            ListaUsuariosPage,
            CadastroProjetosPage,
            ProjetosAtivosPage
        ],
        providers: [{ provide: ErrorHandler, useClass: IonicErrorHandler }, ServiceProvider]
    })
], AppModule);
export { AppModule };
//# sourceMappingURL=app.module.js.map
