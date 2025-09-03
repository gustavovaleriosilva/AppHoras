import { Component, ViewChild } from '@angular/core';
import { Nav, Platform } from 'ionic-angular';
// import { StatusBar, Splashscreen } from 'ionic-native';
import { StatusBar } from '@ionic-native/status-bar';
import { SplashScreen } from '@ionic-native/splash-screen';
import { Events } from 'ionic-angular';
import { HomePage } from '../pages/home/home';
import {ListaUsuariosPage} from '../pages/lista-usuarios/lista-usuarios';
import {AtividadesPage} from '../pages/atividades/atividades';
import { TimelinePage } from '../pages/timeline/timeline';
// import {CadastroProjetosPage} from '../pages/cadastro-projetos/cadastro-projetos';
// import { ProjetosAtivosPage} from '../projetos-ativos/projetos-ativos';
import {ServiceProvider} from '../providers/service-provider';
import {Storage} from '@ionic/storage';

@Component({
  templateUrl: 'app.html'
})
export class MyApp {
  @ViewChild(Nav) nav: Nav;
rootPage = HomePage;
pages: Array<{title: string, component: any}>;
isPC : boolean = false;
showMenu : boolean = true;
home: any = HomePage;
  constructor(platform: Platform,
              public service : ServiceProvider,
              public statusBar: StatusBar,
              public storage:Storage,
              public splashscreen:SplashScreen,
              public events: Events) {
    platform.ready().then(() => {
      // Okay, so the platform is ready and our plugins are available.
      // Here you can do any higher level native things you might need.
      statusBar.styleDefault();
      splashscreen.hide();
    });
    this.pages = [
    //  { title: 'HomePage', component: HomePage },
    //  { title: 'Lista de Usuários', component: ListaUsuariosPage },
    //  { title: 'Cadastro de Projetos', component: CadastroProjetosPage },
    //    { title: 'Timeline', component: TimelinePage },
          { title: 'Atividades', component: AtividadesPage }
    ];
    this.getUser();
    this.showMenu = false

    events.subscribe('user:menu', (ativo) => {
        this.showMenu = ativo
        this.getUser();
       // console.log('Menu ativo: ' + ativo);
      });

    if (platform.is('core')) {
       this.isPC = true;
      // console.log("I'm an core device!");
     }
  }

  user:any;
  getUser(){
      this.storage.get("user").then((data)=> {
        this.user = data;
     //  console.log("user> "+data)
      }) ;
    }

  openPage(page) {
    this.nav.setRoot(page.component);
  }

  public logoff()
  {
    this.storage.clear();
    location.reload();
  }
  listaUsuarios(){
      this.nav.setRoot(ListaUsuariosPage);
  }
  timeline(){
      this.nav.setRoot(TimelinePage);
      //let browser = this.InAppBrowser.create('https://ionicframework.com/');
  }
}
