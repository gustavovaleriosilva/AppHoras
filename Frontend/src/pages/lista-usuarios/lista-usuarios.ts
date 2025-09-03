import { Component, OnInit } from '@angular/core';
import { NavController, NavParams } from 'ionic-angular';
import { AlertController } from 'ionic-angular';
import {ServiceProvider} from '../../providers/service-provider';

@Component({
  selector: 'page-lista-usuarios',
  templateUrl: 'lista-usuarios.html'
})
export class ListaUsuariosPage  implements OnInit {

  users : any[];
  lockUserToAddHour = false;

  constructor(
      public navCtrl: NavController,
      public navParams: NavParams,
      public alertCtrl: AlertController,
      public service : ServiceProvider) {}

  ionViewDidLoad() {
    console.log('ionViewDidLoad ListaUsuariosPage');
  }

getListaUsuarios(){
    this.service.get().subscribe(
        data=> this.service.listuser = data,
        err=> console.log(err)
        );
}

lockAppHourByUser(status, iduser) {

  console.log(this.service.listuser)

  let datetoblock = Date();
  let statusFinal = 0;

  if (status == 0) {
    statusFinal = 1;
  } else {
    statusFinal = 0;
  }

  this.service.addAuthUserChangeHourByDate(iduser, statusFinal).subscribe((datastatus: any) => {
    if (datastatus) {
      if (status == 0) {
        this.service.listuser.forEach(info => {
          if (info.ID == iduser) {
            info.status = true;
          }
        })
         this.service.listuser = this.service.listuser;
      } else {
        this.service.listuser.forEach(info => {
          if (info.ID == iduser) {
            info.status = false;
          }
        })
        this.service.listuser = this.service.listuser;
      }
    }
  });
}

  ngOnInit(){
    this.getListaUsuarios();
  }
        doPrompt() {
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
                text: 'Cria',
                handler: data => {
                  console.log('Entrar clicado');
                  console.log(data);
                  this.postDados(data);
                }
              }
            ]
          });
          prompt.present();
        }

  postDados(req){
	this.service.postData(req)
		.subscribe(
			data=>console.log("DATA:"+ data +"  |||  U: " + data['usuario'] + " |   S: " + data['senha']),
			err=>console.log(err)
		);
    //this.getListaUsuarios();
}
}
