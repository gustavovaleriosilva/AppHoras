// import { TimelinePage } from './../timeline/timeline';
import { Component, OnInit } from '@angular/core';
import { Platform } from 'ionic-angular';
import { NavController } from 'ionic-angular';
import { AlertController } from 'ionic-angular';
import {ServiceProvider} from '../../providers/service-provider';
import {ListaUsuariosPage} from '../lista-usuarios/lista-usuarios';
import {CadastroProjetosPage} from '../cadastro-projetos/cadastro-projetos';
import {AtividadesPage} from '../atividades/atividades';
import { Events } from 'ionic-angular';
import { LoadingController } from 'ionic-angular';
import {Storage} from '@ionic/storage';
import { PopoverController } from 'ionic-angular';
import { ToastController } from 'ionic-angular';
// começo testes toPromise();
//declare var FCMPlugin;
@Component({
  selector: 'page-home',
  templateUrl: 'home.html'
})
export class HomePage implements OnInit {
  public msg: string =  "testes";
  todo = {}
  v : boolean;

  func(i){
    i=!i
  }
ngOnInit(){

//
//  this.service.get().subscribe(
//      data=> this.users = data,
//      err=> console.log("A " + err)
//      );
  //   console.log("testes")


}
user:String;
pass:String;
updateUserPass()
{
//  this.user = this.service.usuario;
// this.pass = this.service.senha;

this.storage.get("user").then((data)=> {
  this.user = data;
 //console.log("user> "+data)
}) ;
this.storage.get("pass").then((data)=> {
  this.pass = data;
 //console.log("pass> "+data)
}) ;
}



public logoff()
{
  this.storage.clear();
  this.isLogged=false;
  this.events.publish('user:menu', this.isLogged);
  this.updateUserPass();
  setTimeout(() => {
    let data =     { usuario: this.user, senha: this.pass};
    this.verificaLogin(data);
  }, 500);
  //location.reload();
}

  verificaLogin(req){
  this.service.isValidUser(req)
    .subscribe(
      (data:boolean)=>{
        // console.log("DATA: "+ data);
        // console.log("DATA: "+ typeof(data));
      this.isLogged=data;
      console.log("this.isLogged0 ::::::::: "+this.isLogged);
      if(this.isLogged){
        this.events.publish('user:menu', this.isLogged);
        this.openPage(this.pageAtv);
      }else{
        let toast = this.toastCtrl.create({
            message: 'Usuário ou senha inválidos',
            duration: 3000
          });
          if(this.clickouLogin){
            toast.present();
            this.clickouLogin = false;
          }
      }
       this.loading.dismiss();
    },
      err=>console.log(err)
    );


}


pageAtv: any;

 loading :any;

  constructor(
    public nav: NavController,
    public alertCtrl: AlertController,
    public service : ServiceProvider,
    public plt: Platform,
    public events: Events,
    public load:LoadingController,
    public storage:Storage,
    public toastCtrl: ToastController,
    public popoverCtrl: PopoverController
  ) {
  /*
    this.onNotification();

    FCMPlugin.onTokenRefresh(function(token){
        alert( token );
    });
    FCMPlugin.getToken(function(token){
        alert(token);
    });

    */

    this.loading = this.load.create({
      content: 'Carregando...'
    });
    this.loading.present();

    Promise.all([
            this.storage.get("user").then((data)=> {
              this.user = data;
            // console.log("user> "+data)
           }),
            this.storage.get("pass").then((data)=> {
              this.pass = data;
             //console.log("pass> "+data)
           })
      ]).then(value => {
          let data =     { usuario: this.user, senha: this.pass};
          this.verificaLogin(data);
      }
    );


    this.events = events
    this.pageAtv = AtividadesPage
    // this.pageAtv = TimelinePage



    //this.doPrompt()
  //  this.getDados()
  //this.triggerProvider()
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
  // this.device = this.device + " " + this.plt.height() + " / " + this.plt.width() ;
  this.pages = [
  { title: 'HomePage', component: HomePage },
  { title: 'Lista de Usuários', component: ListaUsuariosPage },
  { title: 'Cadastro de Projetos', component: CadastroProjetosPage },
  { title: 'Atividades', component: AtividadesPage }
  ];
  }


/*
xxx

*/

  async onNotification(){
  	try{
  		await this.plt.ready();
  		FCMPlugin.onNotification((data) =>{
  			console.log(data);
  		},(error) => console.error(error));
  		}
  	catch(e) {
  	console.error(e);
  	}
  }

  isPC : boolean = false;
  users : any[];
  device : any;
  pages: Array<{title: string, component: any}>;

  isLogged : boolean;
  isCore(){
    return this.plt.is('core')
  }
  presentLoadingDefault() {
    let loading = this.load.create({
      content: 'Carregando...'
    });

    loading.present(loading);

    setTimeout(() => {
      loading.dismiss();
    }, 5000);
  }

  login() {
  //  this.presentLoadingDefault();
  console.log('Clickou')
}

  openPage(page) {
    this.nav.setRoot(page);
  }
  usersPage(){
    this.nav.push(ListaUsuariosPage);
  }


  ionViewWillEnter() {
     console.log("I'm alive!");
this.updateUserPass();

//     this.service.get().subscribe(
//         data=> this.users = data,
//         err=> console.log("A " + err)
//         );
   }
//getDados(){
//   this.service.getData().subscribe(
//     data => this.users = data,
//     err => console.log(err)
//   );
//   console.log(this.users)
//}

   logForm() {
     console.log(this.todo)
   }

clickouLogin = false;
  doPrompt() {
    this.clickouLogin = true;
    let prompt = this.alertCtrl.create({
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
          handler: data => {
            console.log('Cancel clicado');
          }
        },
        {
          text: 'Entrar',
          handler: data => {
            console.log('Entrar clicado');
            console.log(data);

                this.storage.set("user", data.usuario);
                this.storage.set("pass", data.senha);
                this.verificaLogin(data);
                this.user=data.usuario;
                this.pass=data.senha;
                /* this.service.getIdUser(this.user, this.pass).subscribe((data: any) => {
                  this.service.userId = data[0]['id'];
                  console.log(this.service.userId)
                }); */
                //this.isLogged = !!(this.service.isValidUser(data))
          }
        }
      ]
    });
    prompt.present();
  }


}
