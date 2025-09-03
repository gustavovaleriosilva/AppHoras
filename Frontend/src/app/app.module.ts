import { AtividadeProjetoComponent } from './../components/atividade-projeto/atividade-projeto';
import { NgModule, ErrorHandler } from '@angular/core';
import { IonicApp, IonicModule, IonicErrorHandler } from 'ionic-angular';
import { MyApp } from './app.component';
import { HomePage } from '../pages/home/home';
import { ListaUsuariosPage } from '../pages/lista-usuarios/lista-usuarios';
import { AtividadesPage } from '../pages/atividades/atividades';
import { TimelinePage } from '../pages/timeline/timeline';
import { CadastroProjetosPage } from '../pages/cadastro-projetos/cadastro-projetos';
import {ServiceProvider} from '../providers/service-provider';
import { ProjetosAtivosPage} from '../pages/projetos-ativos/projetos-ativos';
// import { Storage } from '@ionic/storage';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { StatusBar } from '@ionic-native/status-bar';
import { SplashScreen } from '@ionic-native/splash-screen';
import { IonicStorageModule } from '@ionic/storage';

// import { HttpClientModule } from '@angular/common/http'; 
// import { HttpModule } from '@angular/http';

@NgModule({
  declarations: [
    MyApp,
    HomePage,
    AtividadesPage,
    TimelinePage,
    ListaUsuariosPage,
    CadastroProjetosPage,
    ProjetosAtivosPage,
    AtividadeProjetoComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule ,
    IonicModule.forRoot(MyApp),
    IonicStorageModule.forRoot(),
  ],
  bootstrap: [IonicApp],
  entryComponents: [
    MyApp,
    HomePage,
    AtividadesPage,
    TimelinePage,
    ListaUsuariosPage,
    CadastroProjetosPage,
    ProjetosAtivosPage
  ],
  providers: [{
    provide: ErrorHandler,
     useClass: IonicErrorHandler},
    //  Storage,
     StatusBar,
     SplashScreen,
     ServiceProvider
   ]
})
export class AppModule {}
