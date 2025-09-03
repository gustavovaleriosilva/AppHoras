import { Component } from '@angular/core';
import { NavController, NavParams } from 'ionic-angular';

/*
  Generated class for the CadastroProjetos page.

  See http://ionicframework.com/docs/v2/components/#navigation for more info on
  Ionic pages and navigation.
*/
@Component({
  selector: 'page-cadastro-projetos',
  templateUrl: 'cadastro-projetos.html'
})
export class CadastroProjetosPage {

  desenvolvimento : boolean = true;
  taf : boolean = true;
  tac : boolean = true;
  treinamento : boolean = true;
  outros : boolean = true;

  constructor(public navCtrl: NavController, public navParams: NavParams) {}

  ionViewDidLoad() {
    console.log('ionViewDidLoad CadastroProjetosPage');
  }

  updateItem(item){
    item = !item;
  }

  getEstilo(item){
    if(item) {
        return "blue";
      } else {
        return "gray";
      }
  }

}
