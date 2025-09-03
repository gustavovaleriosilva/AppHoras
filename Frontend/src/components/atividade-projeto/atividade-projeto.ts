import { Component, Input, Output, OnInit, NgZone, ApplicationRef, ChangeDetectorRef, EventEmitter } from '@angular/core';
import { Platform, AlertController, ToastController } from 'ionic-angular';
import { ServiceProvider } from '../../providers/service-provider';
import * as moment from 'moment';
import 'moment/locale/pt-br';

/*
  Generated class for the AtividadeProjeto component.

  See https://angular.io/docs/ts/latest/api/core/index/ComponentMetadata-class.html
  for more info on Angular 2 Components.
*/
@Component({
  selector: 'atividade-projeto',
  templateUrl: 'atividade-projeto.html'
})
export class AtividadeProjetoComponent implements OnInit {

  //isCAE = false;

  porcentagemTESTES = 50;
  blockNote = false;
  disableToogle = false;

  mais(v) {
    v = v + 10;
    if (v > 100) {
      v = 100;
    }
  }
  menos(v) {
    v = v - 10;
    if (v < 0) {
      v = 0;
    }
  }
  ajustaPorcentagem(porcentagem) {
    if (porcentagem < 0) {
      return 0;
    }
    if (porcentagem > 100) {
      return 100;
    }
    return porcentagem;
  }
  exibePorcentagem(porcentagem, ativo) {
    if (porcentagem > 100 && ativo == true) {
      return "(" + Math.round(porcentagem) + "%)"
    }
    return ""
  }
  calculaCor(porcentagem) {
    if (porcentagem <= 50) {
      return '#519251'
    }
    if (porcentagem > 50 && porcentagem <= 80) {
      return '#d2d829'
    }
    if (porcentagem > 80 && porcentagem < 100) {
      return '#d88028'
    }
    if (porcentagem >= 100) {
      return '#d82828'
    }
    return "#d82828"
  }
  constructor(
    public plt: Platform,
    public alertCtrl: AlertController,
    public toastCtrl: ToastController,
    private zone: NgZone,
    public app: ApplicationRef,
    public ref: ChangeDetectorRef,
    public service: ServiceProvider
  ) {

    setInterval(() => {
    }, 1000);

  }
  ngOnInit() {

    if (localStorage.getItem('datetoblock') != null) {
      let date1 = new Date();
      let date2 = JSON.parse(localStorage.getItem('datetoblock'));

      const startTime = new Date(date2);
      const endTime = new Date(date1);
      const difference = endTime.getTime() - startTime.getTime();
      const resultInMinutes = Math.round(difference / 60000);

      //this.service.listuser = JSON.parse(localStorage.getItem('userloc'));

      if (JSON.parse(localStorage.getItem('userloc')) != null) {
        if (resultInMinutes >= 30) {
          this.service.listuser.forEach(info => {
            if (info.usuario == this.service.usuario) {
              info.Enabled = false;
            }
          })
          localStorage.setItem('userloc', JSON.stringify(this.service.listuser));
          localStorage.setItem('datetoblock', JSON.stringify(Date()));
        }
      }
    }
  }


  verificaHorarios(HoraAvaliacaoInicial, HoraAvaliacaoFinal) {
    let retorno = true;

    if (this.listaPRJ) {
      if (this.listaPRJ['listaProjetos']) {
        for (let projetos of this.listaPRJ['listaProjetos']) {
          if (projetos) {
            for (let atividades of projetos.listaAtividades) {
              if (atividades) {
                if (atividades.subatividades) {
                  if (atividades.subatividades !== "undefined") {
                    for (let subatividades of atividades.subatividades) {
                      let inicial = moment(subatividades.horaInicial, 'HH:mm');
                      let final = moment(subatividades.horaFinal, 'HH:mm');
                      let deltaII = HoraAvaliacaoInicial.diff(inicial, 'minutes');
                      let deltaIF = HoraAvaliacaoInicial.diff(final, 'minutes');
                      let deltaFI = HoraAvaliacaoFinal.diff(inicial, 'minutes');
                      let deltaFF = HoraAvaliacaoFinal.diff(final, 'minutes');

                      let inicialEntreExistente = deltaII >= 0 && deltaIF < 0;
                      let finalEntreExistente = deltaFI > 0 && deltaFF <= 0;
                      if (inicialEntreExistente || finalEntreExistente) {
                        retorno = false;
                      }

                      let inicialAvaliacaoMenorExistente = deltaII <= 0;
                      let finalAvaliacaoMaiorExistente = deltaFF >= 0;
                      if (inicialAvaliacaoMenorExistente && finalAvaliacaoMaiorExistente) {
                        retorno = false;
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    } else {

    }
    return retorno;

  }

  getRecentDetections(): void {
    this.zone.run(() => {
    });
  }

  existe(o) {
    let retorno = o !== "undefined";
    return (retorno);
  }
  contaSubAtividades(item) {
    let retorno = 0;
    if (item.subatividades) {
      retorno = item.subatividades.length;
    }
    return retorno;
  }
  NaoTemSubatividades(item) {
    let retorno = true;
    return retorno;
  }

  processaClick(ap){

    if (this.isObsGeralPercent) {
      ap.ObsGeral = this.ObsGeralPercent

      /* this.listaPRJ['listaProjetos'].forEach(element => {
        console.log(element.Descricao)
      }); */

    } else {
      ap.ObsGeral = '';
    }

    if (!this.blockNote) {
      if(this.isDetalhado===false){
        (this.numeroAtivos >= '3' && !ap.ativo) ? {} : ap.ativo=!ap.ativo
        this.eventoOnClick(ap)
      }else{
        ap.ativo=!ap.ativo
        this.eventoOnClick(ap)
      }
    }
  }

  public isDetalhado: any;
  @Input('isDetalhado')
  set getisDetalhado(value: any) {
    this.isDetalhado = value;
  }

  @Output() retornoIsDetalhado = new EventEmitter();

  clickDetalhado() {
    this.retornoIsDetalhado.emit(this.isDetalhado);
  }

  public isBancoDeHoras: boolean;
  @Input('isBancoDeHoras')
  set getisBancoDeHoras(value: any) {
    this.isBancoDeHoras = value;
  }
  @Output() retornoIsBancoDeHoras = new EventEmitter();

  clickBancoDeHoras() {
    this.retornoIsBancoDeHoras.emit(this.isBancoDeHoras);
  }


  isObsGeral: any = false;
  isObsGeralPercent: any = false;
  ObsGeralPercent = '';

  public listaPRJ: any;
  @Input('listaPRJ')
  set getlistaPRJ(value: any) {
    this.listaPRJ = value;
  }

  public currentdate: any;
  @Input('currentdate')
  set getcurrentdate(value: any) {
    this.currentdate = value;
    let tempData = value.split('/');
    this.service.datechoose = tempData[2] + '-' + tempData[1] + '-' + tempData[0];
  }

  public prj: any;
  @Input('projeto')
  set getprojeto(value: any) {
    this.prj = value;
  }

  numeroAtivos: any;
  @Input('numeroAtivos')
  set getnumeroAtivos(value: any) {
    this.numeroAtivos = value;
  }

  @Output()
  mudouIonChange = new EventEmitter<string>();

  @Output()
  clicou = new EventEmitter<string>();

  eventoMudou() {
    this.clicou.emit('mudou');
  }

  eventoIonChanged() {
    this.mudouIonChange.emit('mudou');
    return ""
  }

  eventoOnClick(at) {
    if (at.ativo == false) {
      at.subatividades = [];
    }
    this.clicou.emit('mudou');
  }

  isCore() {
    return this.plt.is('core')
  }
  icone(idAtividade) {
    if (idAtividade == 1) {
      return "md-clipboard";
    } if (idAtividade == 2) {
      return "md-done-all";
    } if (idAtividade == 3) {
      return "md-flash";
    } if (idAtividade == 4) {
      return "ios-paper";
    } if (idAtividade == 5) {
      return "ios-school";
    } if (idAtividade == 6) {
      return "build";
    } if (idAtividade == 7) {
      return "ios-car";
    }
  }

  showPrompt(item) {

    if (this.isObsGeral) {

      let prompt = this.alertCtrl.create({
        title: 'Atividade',
        subTitle: 'Preencha o horário inicial e final',
        message: "",
        inputs: [
          {
            name: 'horaInicial',
            placeholder: 'Horário inicial',
            type: 'time',
            value: "00:00"
          },
          {
            name: 'horaFinal',
            placeholder: 'Horário final',
            type: 'time',
            value: "00:00"
          },
        ],
        buttons: [
          {
            text: 'Cancelar',
            handler: data => {
              console.log('Cancel clicked');
            }
          },
          {
            text: 'Registra',
            handler: data => {
              if (data.horaInicial !== "" && data.horaFinal !== "") {
                let horaInicial = moment(data.horaInicial, 'HH:mm');
                let horaFinal = moment(data.horaFinal, 'HH:mm');
                let delta = horaFinal.diff(horaInicial, 'minutes');
                let tipoSubatividades = typeof (item.subatividades);
                let obsGeral = typeof (item.ObsGeral);
                if (delta > 0) {
                  if (tipoSubatividades == 'undefined') {
                    item.subatividades = [];
                  }
                  if (obsGeral == 'undefined') {
                    item.obsGeral = '';
                  }
                  data.obs = item.ObsGeral;
                  if (this.verificaHorarios(horaInicial, horaFinal)) {
                    let hora6 = moment('6:00', 'HH:mm');
                    let hora22 = moment('22:00', 'HH:mm');

                    if (typeof (data.obs) === 'undefined') {
                      data.obs = ''
                    }
                    if (horaInicial.diff(hora6, 'minutes') < 0 && horaFinal.diff(hora6, 'minutes') > 0) {
                      let temp = { 'horaInicial': data.horaInicial, 'horaFinal': data.horaFinal, 'obs': data.obs, 'isNoturno': true, duracao: 0 }
                      data.horaInicial = hora6.format('HH:mm');
                      temp.horaFinal = hora6.format('HH:mm');
                      temp.obs = temp.obs + " (noturno)"
                      temp.duracao = Math.round(moment(temp.horaFinal, 'HH:mm').diff(moment(temp.horaInicial, 'HH:mm'), 'minutes') / 60 * 100) / 100;
                      item.subatividades.push(temp);
                    }
                    if (horaFinal.diff(hora22, 'minutes') > 0 && horaInicial.diff(hora22, 'minutes') < 0) {
                      let temp = { 'horaInicial': data.horaInicial, 'horaFinal': data.horaFinal, 'obs': data.obs, 'isNoturno': true, duracao: 0 }
                      temp.horaInicial = hora22.format('HH:mm');
                      data.horaFinal = hora22.format('HH:mm');
                      temp.obs = temp.obs + " (noturno)"
                      temp.duracao = Math.round(moment(temp.horaFinal, 'HH:mm').diff(moment(temp.horaInicial, 'HH:mm'), 'minutes') / 60 * 100) / 100;
                      item.subatividades.push(temp);
                    }
                    if (horaFinal.diff(hora6, 'minutes') < 0) {
                      data.obs = data.obs + " (noturno)"
                      data.isNoturno = true;
                    }
                    if (horaInicial.diff(hora22, 'minutes') > 0) {
                      data.obs = data.obs + " (noturno)"
                      data.isNoturno = true;
                    }
                    data.duracao = Math.round(moment(data.horaFinal, 'HH:mm').diff(moment(data.horaInicial, 'HH:mm'), 'minutes') / 60 * 100) / 100;

                    item.subatividades.push(data);
                    function compare(a, b) {
                      let x = moment(a.horaInicial, 'HH:mm');
                      let y = moment(b.horaInicial, 'HH:mm');
                      if (x.diff(y, 'minutes') < 0)
                        return -1;
                      if (x.diff(y, 'minutes') > 0)
                        return 1;
                      return 0;
                    }

                    item.subatividades.sort(compare);
                    this.clicou.emit('mudou');
                  } else {
                    let toast = this.toastCtrl.create({
                      message: 'Horário coincide com outra atividade',
                      duration: 3000
                    });
                    toast.present();
                  }
                } else {
                  let toast = this.toastCtrl.create({
                    message: 'Data inicial deve ser menor que a final',
                    duration: 3000
                  });
                  toast.present();
                }
              } else {
                let toast = this.toastCtrl.create({
                  message: 'Data inválida!',
                  duration: 3000
                });
                toast.present();
              }
            }
          }
        ]
      });
      prompt.present();
    } else {
      let prompt = this.alertCtrl.create({
        title: 'Atividade',
        subTitle: 'Preencha o horário inicial e final',
        message: "",
        inputs: [
          {
            name: 'horaInicial',
            placeholder: 'Horário inicial',
            type: 'time',
            value: "00:00"
          },
          {
            name: 'horaFinal',
            placeholder: 'Horário final',
            type: 'time',
            value: "00:00"
          },
          {
            name: 'obs',
            placeholder: 'Observações'
          },
        ],
        buttons: [
          {
            text: 'Cancelar',
            handler: data => {
            }
          },
          {
            text: 'Registra',
            handler: data => {

              if (data.horaInicial !== "" && data.horaFinal !== "") {
                let horaInicial = moment(data.horaInicial, 'HH:mm');
                let horaFinal = moment(data.horaFinal, 'HH:mm');

                let delta = horaFinal.diff(horaInicial, 'minutes');

                let tipoSubatividades = typeof (item.subatividades);
                if (delta > 0) {
                  if (tipoSubatividades == 'undefined') {
                    item.subatividades = [];
                  }
                  if (this.verificaHorarios(horaInicial, horaFinal)) {
                    let hora6 = moment('6:00', 'HH:mm');
                    let hora22 = moment('22:00', 'HH:mm');

                    if (typeof (data.obs) === 'undefined') {
                      data.obs = ''
                    }
                    if (horaInicial.diff(hora6, 'minutes') < 0 && horaFinal.diff(hora6, 'minutes') > 0) {
                      let temp = { 'horaInicial': data.horaInicial, 'horaFinal': data.horaFinal, 'obs': data.obs, 'isNoturno': true, duracao: 0 }
                      data.horaInicial = hora6.format('HH:mm');
                      temp.horaFinal = hora6.format('HH:mm');
                      temp.obs = temp.obs + " (noturno)"
                      temp.duracao = moment(temp.horaFinal, 'HH:mm').diff(moment(temp.horaInicial, 'HH:mm'), 'minutes') / 60;
                      item.subatividades.push(temp);
                    }
                    if (horaFinal.diff(hora22, 'minutes') > 0 && horaInicial.diff(hora22, 'minutes') < 0) {
                      let temp = { 'horaInicial': data.horaInicial, 'horaFinal': data.horaFinal, 'obs': data.obs, 'isNoturno': true, duracao: 0 }
                      temp.horaInicial = hora22.format('HH:mm');
                      data.horaFinal = hora22.format('HH:mm');
                      temp.obs = temp.obs + " (noturno)"
                      temp.duracao = moment(temp.horaFinal, 'HH:mm').diff(moment(temp.horaInicial, 'HH:mm'), 'minutes') / 60;
                      item.subatividades.push(temp);
                    }
                    if (horaFinal.diff(hora6, 'minutes') < 0) {
                      data.obs = data.obs + " (noturno)"
                      data.isNoturno = true;
                    }
                    if (horaInicial.diff(hora22, 'minutes') > 0) {
                      data.obs = data.obs + " (noturno)"
                      data.isNoturno = true;
                    }
                    data.duracao = moment(data.horaFinal, 'HH:mm').diff(moment(data.horaInicial, 'HH:mm'), 'minutes') / 60;

                    item.subatividades.push(data);

                    function compare(a, b) {
                      let x = moment(a.horaInicial, 'HH:mm');
                      let y = moment(b.horaInicial, 'HH:mm');
                      if (x.diff(y, 'minutes') < 0)
                        return -1;
                      if (x.diff(y, 'minutes') > 0)
                        return 1;
                      return 0;
                    }

                    item.subatividades.sort(compare);
                    this.clicou.emit('mudou');
                  } else {
                    let toast = this.toastCtrl.create({
                      message: 'Horário coincide com outra atividade',
                      duration: 3000
                    });
                    toast.present();
                  }

                } else {
                  let toast = this.toastCtrl.create({
                    message: 'Data inicial deve ser menor que a final',
                    duration: 3000
                  });
                  toast.present();
                }
              } else {
                let toast = this.toastCtrl.create({
                  message: 'Data inválida!',
                  duration: 3000
                });
                toast.present();
              }
            }
          }
        ]
      });
      prompt.present();
    }
  }
  inverte(ap) {
    return (!ap.ativo)
  }
  deleteSubAt(at, item) {

    at.splice(item, 1);
    this.clicou.emit('mudou');
  }

}
