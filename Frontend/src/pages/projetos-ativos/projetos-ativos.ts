import { Component } from '@angular/core';
import { NavController, NavParams } from 'ionic-angular';
import {ServiceProvider} from '../../providers/service-provider';
import {Storage} from '@ionic/storage';
import { Events } from 'ionic-angular';
import { Platform } from 'ionic-angular';

//import {Storage} from 'ionic-angular';
/*
  Generated class for the ProjetosAtivos page.

  See http://ionicframework.com/docs/v2/components/#navigation for more info on
  Ionic pages and navigation.
*/
@Component({
  selector: 'page-projetos-ativos',
  templateUrl: 'projetos-ativos.html'
})

export class ProjetosAtivosPage {

  constructor(
                public service : ServiceProvider,
                public navCtrl: NavController,
                public navParams: NavParams,
                public storage:Storage,
                public events: Events,
                public plt: Platform
              ) {
                this.recebeDadosExecutaTarefas();
              }
exibeProjeto(nome,descricao){
  let retorno = "";
  if(nome === descricao){
    retorno = nome;
  }else{
    retorno = nome + " - " + descricao;
  }
  return retorno;
}

recebeDadosExecutaTarefas(){
    this.projetos = []
    this.ativos =[];
      this.service.getListaProjetos().subscribe(
          data=> {
                     if(data!=null){
                       this.projetos = data
                     }else{
                     }
                     Promise.all([
                     this.storage.get("prjAtivos").then((data)=> {
                       if(data!=null){
                          this.ativos  = data;
                       }else{
                       }
                      console.log("resposta storage> "+data)
                     })
                   ]).then(value => {
                            this.projAtivos()
                       }
                     );
                 },
          err=> console.log(err)
        )


  }
  isCore(){
    return this.plt.is('core')
  }
   ngOnInit(){

   }

  ionViewDidLoad() {

  }

   projetos: any[];
   getListaProjetos(){
       this.service.getListaProjetos().subscribe(
           data=> this.projetos = data,
           err=> console.log(err)
           );

   }

   itemSelected(evento){

     if(this.projetos!=null){
         this.ativos = [];
         let c : number = 0;
         let s : String = "";

         for ( let i= 0, _len = this.projetos.length; i < _len; i++ ) {
               if(this.projetos[i]["ativo"] ){
                  this.ativos[c] = this.projetos[i]["idProjeto"];
                  c = c + 1;
                  s = s + " " + this.projetos[i]["idProjeto"] + ",";
               }
        }
             console.log("selecionados::: " + s)

             this.service.addPrjByUser(this.service.userId, evento.idProjeto, evento.ativo).subscribe((data: any) => {
              if (data) {
                console.log('PRJ ALTERADO COM SUCESSO');
                this.storage.set("prjAtivos", this.ativos);
                this.events.publish('prj:ativos', this.ativos);
              }
             });
             /* this.storage.set("prjAtivos", this.ativos);
             this.events.publish('prj:ativos', this.ativos); */
       }
    }



ativos : number[];
   projAtivos() {
       if (this.ativos != null && this.projetos!=null){
          for ( let i= 0, _len = this.projetos.length; i < _len; i++ ) { // AQUI TROCAR CONTAGEM PARA VALOR MAX do indice do projeto
            this.projetos[i]["ativo"] = false;
            if( this.ativos.indexOf(this.projetos[i]["idProjeto"])>-1){
                this.projetos[i]["ativo"] = true;
                console.log("==="+this.projetos[i]["NomeProjeto"])

            }
         }
      }
    }

}
