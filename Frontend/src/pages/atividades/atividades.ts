import { Component} from '@angular/core';
import { NavController, NavParams, Events } from 'ionic-angular';
import { ServiceProvider } from '../../providers/service-provider';
import { AlertController } from 'ionic-angular';
import { ProjetosAtivosPage } from '../projetos-ativos/projetos-ativos';
import { LoadingController } from 'ionic-angular';
import 'rxjs/add/operator/map';
import { Storage } from '@ionic/storage';
import { ToastController } from 'ionic-angular';
import { Platform } from 'ionic-angular';
import { FabContainer } from 'ionic-angular';
import * as moment from 'moment';
import 'moment/locale/pt-br';
import CryptoJS from 'crypto-js';
import { HttpClient, HttpHeaders } from '../../../node_modules/@angular/common/http';
import { tap } from 'rxjs/operators';

@Component({
  selector: 'page-atividades',
  templateUrl: 'atividades.html'
})
export class AtividadesPage {
  p1Ativo: boolean;
  p2Ativo: boolean;
  p3Ativo: boolean;
  isMD: boolean = false;
  tipoPagina: string;
  atvProj_original: any[];
  atvProj: any[];
  data: Date;
  mydata: string;
  dataFormatada: string;
  dataFormatadaTela: string;
  nomeprojeto: string;
  descprojeto: string;
  range2: any;
  range3: any;
  listahoras = [];
  totalhoras: number = 0;
  testCheckboxOpen: any;
  testCheckboxResult: any;
  diferenca;
  diferencaprj;
  strdescprojetos = [];
  listaactions = [];
  listahorasnot = [];
  listahoraSlack = [];
  listaIdPrj = [];
  count: number = 0;
  idUsuario;
  pass;
  hortotal;
  idPrjAnt;
  idPrjAnt2;
  flagDeleteAray: boolean = false;
  prjAnt: string = '';
  sumHoursTotal;
  listHourTotal = [];
  idPrjExtraHour;
  typeConsultUser = 0;
  blockNote = false;
  disableToogle = false;
  dataFormatadaTelaBetweenDate: string;
  //USADOS PARA ENVIO DE MENSAGEM PARA O SLACK DA HORA LIMITE
 /*  private webHook = 'https://hooks.slack.com/services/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'; */
  private webHook = 'https://hooks.slack.com/services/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';
  private options = {
      headers: new HttpHeaders(
          { 'Content-Type': 'application/x-www-form-urlencoded' }
      )
  }; 

  arrAtv: Array<{ nome: string, prj: string, indPrj: number, indAtv: number }>;
  v: String;

  user: any;
  constructor(public navCtrl: NavController,
    public navParams: NavParams,
    public service: ServiceProvider,
    public events: Events,
    public load: LoadingController,
    public alertCtrl: AlertController,
    public http: HttpClient,
    public storage: Storage,
    public toastCtrl: ToastController,
    public plt: Platform

  ) {
    this.fab = null;
    this.storage.get("user").then((data) => {
      this.user = data;
      this.getListaAtividadesSemPreenchimento();
    });


    this.storage.get("pass").then((data) => {
      this.pass = data;
    });

    events.subscribe('prj:ativos', (prjAtiv) => {
      this.projetosAtivos = prjAtiv;
      this.getListaAtividadesProjeto();
    });
  }
  isCore() {
    return this.plt.is('core')
  }

  ngOnInit() {

    /* this.service.get().subscribe((datast: any) => {
      console.log(datast)
    }); */


    this.service.getActualDate().subscribe((data: any) => {
      let tempData = data.split('-');
      this.dataFormatadaTela = tempData[2] + '/' + tempData[1] + '/' + tempData[0];
    });

    let currentDate = moment(Date()).format('YYYY-MM-DD');
    let tempData = currentDate.split('-');

    const startTime = new Date(this.service.datechoose);
    const endTime = new Date(currentDate);
    const difference = endTime.getTime() - startTime.getTime();
    const resultInDays = Math.ceil(difference / (1000 * 3600 * 24));

    if (tempData[2] == '15') {
      this.blockNote = true;
      this.disableToogle = true;
    } else {
      this.blockNote = false;
      this.disableToogle = false;
    }

    if (this.user != '') {
      this.getIdUser(this.user, this.pass);
    }

    this.service.listaDurationHour = [];

    this.atvProj = []
    this.v = CryptoJS.MD5("Message")
    this.arrAtv = [
      { nome: '', prj: '', indPrj: 0, indAtv: 0 },
      { nome: '', prj: '', indPrj: 0, indAtv: 0 },
      { nome: '', prj: '', indPrj: 0, indAtv: 0 },
    ];
    this.numeroAtivos = 0
    this.p3Ativo = false;
    this.range3 = {
      lower: 30,
      upper: 60
    };
    this.range2 = 50
    this.data = new Date();
    this.atualizaDataFormatada();
  }

  openProjetosAtivos() {
    this.navCtrl.push(ProjetosAtivosPage);
  }

  stopPropagation(e) {
    e.stopPropagation()
  }

  fab: FabContainer;
  defineFAB(fab1: FabContainer) {
    this.fab = fab1;
  }
  vaiParaDia(dia: Date, fab1: FabContainer) {


        let dateAtual = moment(dia).format('YYYY-MM-DD')
        let tempCurrDate = dateAtual.split('-');
        let hasuserblock = JSON.parse(localStorage.getItem('userloc'));
        let userautho = false;

        if (hasuserblock != null) {
          hasuserblock.forEach(element => {
            if (this.service.usuario == element.usuario) {
              userautho = element.Enabled;
            }
          });
        }

        this.service.getActualDate().subscribe((data: any) => {

          let tempData = data.split('-');

          if (tempData[1] == tempCurrDate[1]) {
            this.fab.close();
            this.postDados();
            this.data = new Date(dia);
            this.atualizaDataFormatada();
            this.mydata = this.data.getFullYear() + "-" + this.data.getMonth() + "-" + this.data.getDate()
            this.numeroAtivos = 0
            this.range3 = {
              lower: 30,
              upper: 60
            };
            this.range2 = 50
            this.atvProj = [];
            this.getListaAtividadesProjeto();
        } else {
          if (tempData[2] >= '01') {
            this.blockNote = true;
           /*  this.service.checkAuthUserChangeHourByDate(this.service.userId).subscribe((statusresponse: any) => {
              if (statusresponse) {
                let dia: Date = moment(data.date,'YYYY-MM-DD').toDate()
                this.postDados();
                this.data = new Date(dia);
                this.atualizaDataFormatada();
                this.mydata = this.data.getFullYear() + "-" + this.data.getMonth() + "-" + this.data.getDate()

                this.numeroAtivos = 0
                this.range3 = {
                  lower: 30,
                  upper: 60
                };
                this.range2 = 50
                this.atvProj = [];
                this.getListaAtividadesProjeto();
              } else {
                let alert = this.alertCtrl.create({
                title: 'Alterações no mês anterior são bloqueadas.',
                message: 'Entrar em contato com a Mariana Salmazo.',
                cssClass:'profalert',
              });
              alert.present();
              }
            }); */
          } else {
            this.fab.close();
            this.postDados();
            this.data = new Date(dia);
            this.atualizaDataFormatada();
            this.mydata = this.data.getFullYear() + "-" + this.data.getMonth() + "-" + this.data.getDate()
            this.numeroAtivos = 0
            this.range3 = {
              lower: 30,
              upper: 60
            };
            this.range2 = 50
            this.atvProj = [];
            this.getListaAtividadesProjeto();
          }
        }
      });
  }


  escolheDia() {
      const prompt = this.alertCtrl.create({
        title: 'Data',
        message: "Escolha uma data",
        inputs: [
          {
            name: 'date',
            placeholder: 'Data',
            type: 'date',
            value: moment().format('YYYY-MM-DD')
          },
        ],
        buttons: [
          {
            text: 'Cancelar',
            handler: data => {
            }
          },
          {
            text: 'Vai para data',
            handler: data => {
              if( moment().diff(moment(data.date,'YYYY-MM-DD')) < 0 ){
                let toast = this.toastCtrl.create({
                  message: 'Data inválida',
                  duration: 3000
                });
                toast.present();
              }else{ /// data CORRETA

                let hasuserblock = JSON.parse(localStorage.getItem('userloc'));
                let userautho = false;

                if (hasuserblock != null) {
                  hasuserblock.forEach(element => {
                    if (this.service.usuario == element.usuario) {
                      userautho = element.Enabled;
                    }
                  });
                }


                let tempCurrDate = data.date.split('-');

                this.service.getActualDate().subscribe((datacurr: any) => {

                  let tempData = datacurr.split('-');

                  if (tempData[1] == tempCurrDate[1]) {
                    let dia: Date = moment(data.date,'YYYY-MM-DD').toDate()
                    this.postDados();
                    this.data = new Date(dia);
                    console.log(this.data)
                    this.atualizaDataFormatada();
                    this.mydata = this.data.getFullYear() + "-" + this.data.getMonth() + "-" + this.data.getDate()

                    this.numeroAtivos = 0
                    this.range3 = {
                      lower: 30,
                      upper: 60
                    };
                    this.range2 = 50
                    this.atvProj = [];
                    this.getListaAtividadesProjeto();
                  } else {
                    if (tempData[2] >= '01') {
                      /* this.service.checkAuthUserChangeHourByDate(this.service.userId).subscribe((statusresponse: any) => {
                        if (statusresponse) {
                          let dia: Date = moment(data.date,'YYYY-MM-DD').toDate()
                          this.postDados();
                          this.data = new Date(dia);
                          this.atualizaDataFormatada();
                          this.mydata = this.data.getFullYear() + "-" + this.data.getMonth() + "-" + this.data.getDate()

                          this.numeroAtivos = 0
                          this.range3 = {
                            lower: 30,
                            upper: 60
                          };
                          this.range2 = 50
                          this.atvProj = [];
                          this.getListaAtividadesProjeto();
                        } else {
                          let alert = this.alertCtrl.create({
                          title: 'Alterações no mês anterior são bloqueadas.',
                          message: 'Entrar em contato com a Mariana Salmazo.',
                          cssClass:'profalert',
                        });
                        alert.present();
                        }
                      }); */
                    } else {
                      let dia: Date = moment(data.date,'YYYY-MM-DD').toDate()
                      this.postDados();
                      this.data = new Date(dia);
                      console.log(this.data)
                      this.atualizaDataFormatada();
                      this.mydata = this.data.getFullYear() + "-" + this.data.getMonth() + "-" + this.data.getDate()

                      this.numeroAtivos = 0
                      this.range3 = {
                        lower: 30,
                        upper: 60
                      };
                      this.range2 = 50
                      this.atvProj = [];
                      this.getListaAtividadesProjeto();
                    }
                  }
                });
              }

            }
          }
        ]
      });
      prompt.present();
  }

  diaAnterior() {

    this.storage.get("prjAtivos").then((data)=> {
      if(data!=null){
         console.log(data)
      }else{
        console.log('estou vazio')
      }
    })

    this.sumHoursTotal = 0;
    let currentDate = moment(Date()).format('YYYY-MM-DD');
    let tempCurrDate = this.dataFormatadaTelaBetweenDate.split('/');
    let userautho = false;
    let hasuserblock = JSON.parse(localStorage.getItem('userloc'));

    if (hasuserblock != null) {
      hasuserblock.forEach(element => {
        if (this.service.usuario == element.usuario) {
          userautho = element.Enabled;
        }
      });
    }


    this.atualizaDataFormatada();

    this.service.getActualDate().subscribe((data: any) => {

        let tempData = data.split('-');

        if (tempData[1] == tempCurrDate[1]) {
          this.postDados();

        if (this.fab !== null) {
          this.fab.close();
        }

        this.blockNote = false;
        this.data.setTime(this.data.getTime() - (24 * 60 * 60 * 1000))
        this.atualizaDataFormatada();
        this.mydata = this.data.getFullYear() + "-" + this.data.getMonth() + "-" + this.data.getDate()

        this.numeroAtivos = 0
        this.range3 = {
          lower: 30,
          upper: 60
        };
        this.range2 = 50
        this.atvProj = [];
        this.getListaAtividadesProjeto();
      } else {
        if (tempData[2] >= '01') {
          this.blockNote = true;
          /* this.service.checkAuthUserChangeHourByDate(this.service.userId).subscribe((statusresponse: any) => {
            if (statusresponse) {
              let dia: Date = moment(data.date,'YYYY-MM-DD').toDate()
              this.postDados();
              this.data = new Date(dia);
              this.atualizaDataFormatada();
              this.mydata = this.data.getFullYear() + "-" + this.data.getMonth() + "-" + this.data.getDate()

              this.numeroAtivos = 0
              this.range3 = {
                lower: 30,
                upper: 60
              };
              this.range2 = 50
              this.atvProj = [];
              this.getListaAtividadesProjeto();
            } else {
              let alert = this.alertCtrl.create({
              title: 'Alterações no mês anterior são bloqueadas.',
              message: 'Entrar em contato com a Mariana Salmazo.',
              cssClass:'profalert',
            });
            alert.present();
            }
          }); */
        } else {
          this.postDados();

          if (this.fab !== null) {
            this.fab.close();
          }

          this.blockNote = false;
          this.data.setTime(this.data.getTime() - (24 * 60 * 60 * 1000))
          this.atualizaDataFormatada();
          this.mydata = this.data.getFullYear() + "-" + this.data.getMonth() + "-" + this.data.getDate()

          this.numeroAtivos = 0
          this.range3 = {
            lower: 30,
            upper: 60
          };
          this.range2 = 50
          this.atvProj = [];
          this.getListaAtividadesProjeto();
        }
      }
    });


    /* this.data.setTime(this.data.getTime() - (24 * 60 * 60 * 1000))
    this.atualizaDataFormatada();
    this.mydata = this.data.getFullYear() + "-" + this.data.getMonth() + "-" + this.data.getDate()

    this.numeroAtivos = 0
    this.range3 = {
      lower: 30,
      upper: 60
    };
    this.range2 = 50
    this.atvProj = [];
    this.getListaAtividadesProjeto(); */
  }

  diaProximo() {

    this.sumHoursTotal = 0;

    if (this.fab !== null) {
      this.fab.close();
    }

    let hoje = new Date()
    let dataTemp = new Date()
    dataTemp.setTime(+this.data.getTime() + (24 * 60 * 60 * 1000));

    console.log(dataTemp.getTime())
    console.log(dataTemp)

    if (dataTemp.getTime() - hoje.getTime() <= 0) {

      this.postDados();
      this.data.setTime(this.data.getTime() + (24 * 60 * 60 * 1000))
      this.atualizaDataFormatada();
      this.mydata = this.data.getFullYear() + "-" + this.data.getMonth() + "-" + this.data.getDate()

      this.numeroAtivos = 0
      this.range3 = {
        lower: 30,
        upper: 60
      };
      this.range2 = 50
      this.fnumeroDeAtivos()
      this.atvProj = [];
      this.getListaAtividadesProjeto();
    } else {
      let toast = this.toastCtrl.create({
        message: 'Apenas atividades passadas',
        duration: 3000
      });
      toast.present();
    }


  }
  ionViewWillLeave() {
    this.postDados();
  }
  ionViewDidLeave() {
    this.postDados();
  }
  ionViewWillUnload() {
    this.postDados();
  }
  ionViewCanLeave() {
    this.postDados();
  }
  exit() {
    this.postDados();
  }
  onPageWillLeave() {
    this.postDados();
  }

  atualizaPorEscolha() {
    let tempData = this.mydata.split('-');
    this.data = new Date(+tempData[0], +tempData[1], +tempData[2]);
    this.atualizaDataFormatada();
  }

  diaSemana: String;
  dataDB: String;
  atualizaDataFormatada() {
    let diaSemana = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
    let meses = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    let dayFull = '';
    let monthFull = '';
    this.diaSemana = diaSemana[+this.data.getDay()]
    this.dataFormatada = this.data.getDate() + "/" + meses[+this.data.getMonth()] + "/" + this.data.getFullYear();

    if (this.data.getDate() < 10) {
      dayFull = '0' + this.data.getDate();
    } else {
      dayFull = this.data.getDate().toString();
    }

    if (meses[+this.data.getMonth()]  < 10) {
      monthFull = '0' + meses[+this.data.getMonth()];
    } else {
      monthFull = meses[+this.data.getMonth()].toString();
    }

    this.dataFormatadaTela = dayFull + '/' + monthFull + '/' + this.data.getFullYear();
    this.dataFormatadaTelaBetweenDate = dayFull + '/' + monthFull + '/' + this.data.getFullYear();
    this.dataDB = this.data.getFullYear() + "-" + meses[+this.data.getMonth()] + "-" + this.data.getDate();
    this.service.datechoose = this.data.getFullYear() + '-' + monthFull + '-' + dayFull
  }

  b: string = "1";
  logEvent(event, x) {
    x = !(x)
  }

  range2Old: any;
  mudouRange2() {
    if (this.range2 != this.range2Old) {
      this.postDados();
    }
    this.range2Old = this.range2;
  }

  range3Oldlower: any;
  range3Oldupper: any;
  mudouRange3() {

    if (this.range3.upper != this.range3Oldupper || this.range3.lower != this.range3Oldlower) {
      this.postDados();
    }
    this.range3Oldlower = this.range3.lower;
    this.range3Oldupper = this.range3.upper;
  }

  onClick(prj) {

    //this.getIdUser(this.user, this.pass);
    this.totalhoras = 0;
    this.diferenca = 0;
    this.listahorasnot = [];

    if (this.fab !== null) {
      this.fab.close();
    }
    if (this.isDetalhado === true) {

      // GRAVAÇÃO DO DETALHADO
      let obj = this.atvProj
      if (obj['listaProjetos']) {
        for (let projetos of obj['listaProjetos']) {
          if (projetos) {
            for (let atividades of projetos.listaAtividades) {
              if (atividades) {
                if (atividades.subatividades) {
                  if (atividades.subatividades !== "undefined") {
                    for (let subatividades of atividades.subatividades) {

                      if (prj[0]['idProjeto'] == atividades['idProjeto']) {
                        this.listHourTotal.push(
                          {
                            'idprj': projetos['NomeProjeto'] ,
                            'tothoras': subatividades['duracao'],
                            'dataHoraFinal': subatividades['horaFinal'],
                            'dataHoraInicial': subatividades['horaInicial']
                          }
                        )
                      } else {
                        this.sumHoursTotal = 0;
                      }

                      let data = moment(this.data);

                      let inicial = moment(subatividades.horaInicial, 'HH:mm');

                      inicial.set('day', data.get('day'));
                      inicial.set('month', data.get('month'));
                      inicial.set('year', data.get('year'));
                      let final = moment(subatividades.horaFinal, 'HH:mm');
                      final.set('day', data.get('day'));
                      final.set('month', data.get('month'));
                      final.set('year', data.get('year'));

                      subatividades.dataHoraInicial = inicial.format("YYYY-MM-DD HH:mm:ss");
                      subatividades.dataHoraFinal = final.format("YYYY-MM-DD HH:mm:ss");

                      /* for (let i = 0; i < this.service.semPreenchimento.length; i ++) {

                      }
 */
                      if (projetos['listaAtividades'][0]['idProjeto'] == prj[0]['idProjeto']) {
                        var data1 = moment(inicial.format("DD/MM/YYYY HH:mm"), "DD/MM/YYYY hh:mm");
                        var data2 = moment(final.format("DD/MM/YYYY HH:mm"), "DD/MM/YYYY hh:mm");
                        this.diferenca = data2.diff(data1, 'hours');
                        this.listahorasnot.push({'tothoras': this.diferenca})

                        for (let i = 0; i < this.listahorasnot.length; i++) {
                          if (i == 0) {
                            this.diferencaprj = parseFloat(this.listahorasnot[i]['tothoras']);
                          } else {
                            this.diferencaprj = parseFloat(this.diferencaprj) + parseFloat(this.listahorasnot[i]['tothoras']);
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
            if (projetos['listaAtividades'][0]['idProjeto'] == prj[0]['idProjeto']) {
              for (let i = 0; i < this.listahorasnot.length; i++) {
                if (this.diferenca != undefined && this.diferenca != 0) {
                  this.listahoras.push(
                    {
                      horatotal: this.listahorasnot[i]['tothoras']
                    }
                  );
                  this.strdescprojetos.push(
                    {
                      title: 'Projeto: ' + projetos['NomeProjeto'] + ' - ' + projetos['Descricao'] + ' | Realizadas: ' + this.listahorasnot[i]['tothoras'],
                      horatotal: this.listahorasnot[i]['tothoras']
                    }
                  );

                    for (let h = 0; h < this.listahoras.length; h++) {
                      if (h==0) {
                        this.hortotal = parseFloat(this.listahoras[h]['horatotal']);
                      } else {
                        this.hortotal = parseFloat(this.hortotal) + parseFloat(this.listahoras[h]['horatotal']);
                      }
                    }

                  this.count = this.count + 1;
                }
              }

              if (this.hortotal != undefined) {
                this.service.listaDurationHour.push(
                  {
                    'horatotal': this.hortotal
                  }
                )
              }

              this.idPrjExtraHour = projetos['listaAtividades'][0]['idProjeto'];
              this.idPrjAnt = projetos['listaAtividades'][0]['idProjeto'];

              this.listaIdPrj.push(
                {
                  'prj': this.idPrjAnt
                }
              )

            }
            this.listahorasnot = [];
            this.postDados();
          }
        }

        var reduced = [];

        this.listHourTotal.forEach((item) => {

            var duplicated  = reduced.findIndex(redItem => {
                return item.dataHoraFinal == redItem.dataHoraFinal;
            }) > -1;

            if(!duplicated) {
                reduced.push(item);
            }
        });

        for (let i = 0; i < reduced.length; i++) {
          if (i == 0) {
            this.sumHoursTotal = parseFloat(reduced[i]['tothoras'])
          } else {
            this.sumHoursTotal = this.sumHoursTotal + parseFloat(reduced[i]['tothoras'])
          }
        }

        if (this.sumHoursTotal > 12) {
          let alert = this.alertCtrl.create({
            title: 'Limite de 12 horas ultrapassado.',
            message: 'Entrar em contato com Marcelo ou Evandro.',
            cssClass:'profalert',
          });
          alert.present();
          this.horaslimite(this.idPrjExtraHour, this.hortotal, this.strdescprojetos);
        }

        let o = 0;
        o = 0;
        this.totalhoras = 0;
      }
    } else {
      let oldNumAtivos = this.numeroAtivos
      this.fnumeroDeAtivos();
      if (oldNumAtivos == this.numeroAtivos) {
        if (oldNumAtivos == 3) {
          let toast = this.toastCtrl.create({
            message: 'No máximo 3 atividades',
            duration: 3000
          });
          toast.present();
        }
      } else {
        if (this.numeroAtivos == 2) {
          this.range2 = 50;
        }
        if (this.numeroAtivos == 3) {
          this.range3 = {
            lower: 30,
            upper: 70
          };
        }
        this.postDados();
      }
    }
  }

  horaslimite(idprojeto, totalhoras, strdescprojetos) {

    for (let p = 0; p < this.listaIdPrj.length; p++) {
      this.idPrjAnt = this.listaIdPrj[0]['prj']

      if (this.idPrjAnt == this.listaIdPrj[p]['prj']) {
        this.flagDeleteAray = true;
      } else {
        this.flagDeleteAray = false;
      }
    }

    if (this.flagDeleteAray == true) {
      this.strdescprojetos = [];
      this.listahoras = [];
    }

    this.flagDeleteAray = false;

  // console.log(strdescprojetos)

    let d = new Date()

    if (this.count == 0) {
      this.listahoraSlack.push(
        {title: 'Apontamento: ' + moment(d).format('DD/MM/YYYY HH:mm')},
        {title: 'Trabalho: ' + this.dataFormatada}
      )
    }

    /* if (totalhoras > 12) {
      let alert = this.alertCtrl.create({
        title: 'Limite de 12 horas ultrapassado.',
        message: 'Entrar em contato com Marcelo ou Evandro.',
        cssClass:'profalert',
      });
      alert.present();
    } */

    this.service.gethoraslimite(idprojeto).subscribe((data: any) => {
      for (let i = 0; i < data.length; i++) {
        if (data[i]['DailyHoursLimit'] != undefined) {
          if (totalhoras > data[i]['DailyHoursLimit']) {

            for (let h = 0; h < strdescprojetos.length;h++) {
              this.listahoraSlack.push(strdescprojetos[h])
            }

            this.listahoraSlack.push(
              {title: 'Total de horas: ' + totalhoras}
            );

            const message = {
              channel: data[i]['CanalSlack'],
              attachments: [
                  {
                      author_name: 'Usuário: ' + this.user,
                      color: 'danger',
                      fields: this.listahoraSlack,
                      actions: [
                        {
                          'name':'sim',
                          'type':'button',
                          'value':'sim',
                          'text':'Autorizar'
                        },
                        {
                          'name':'nao',
                          'type':'button',
                          'value':'nao',
                          'text':'Não autorizar',
                          'url': 'http://192.168.22.146:9090/index.aspx?iduser='+ this.idUsuario +'_'+ moment(this.dataFormatada).format("DD-MM-YYYY") +'_2'
                        }
                      ]
                  }
              ]
          }
            console.log(message)
            this.http.post(this.webHook, message, this.options).subscribe();

            totalhoras = 0;
            this.hortotal = 0;
            this.listahoras = [];
            this.listahoraSlack = [];
            this.totalhoras = 0;
            this.diferenca = 0;
            this.count = 0;
            this.prjAnt = '';
          }
        }
      }
    })
  }



  fnumeroDeAtivos() {
    this.numeroAtivos = 0
    for (let i_p = 0, _len = this.atvProj["listaProjetos"].length; i_p < _len; i_p++) {
      for (let i_a = 0, _len = this.atvProj["listaProjetos"][i_p]["listaAtividades"].length; i_a < _len; i_a++) {
        if (this.atvProj["listaProjetos"][i_p]["listaAtividades"][i_a]["ativo"]) {
          let x: number = this.numeroAtivos
          if (x < 3) {

            //para preencher a Porcentagem
            if (x == 0) {
              this.range3 = {
                lower: 30,
                upper: 60
              };
              this.range2 = +this.atvProj["listaProjetos"][i_p]["listaAtividades"][i_a]["porcentagem"]
            }
            if (x == 2) {
              this.range3 = {
                lower: +this.range2,
                upper: 100 - this.atvProj["listaProjetos"][i_p]["listaAtividades"][i_a]["porcentagem"]
              };
              this.range2 = 50
            }

            this.arrAtv[x].nome = this.atvProj["listaProjetos"][i_p]["listaAtividades"][i_a]["NomeAtividade"]
            this.arrAtv[x].prj = this.atvProj["listaProjetos"][i_p]["NomeProjeto"]
            this.arrAtv[x].indPrj = i_p
            this.arrAtv[x].indAtv = i_a
          }
          this.numeroAtivos = this.numeroAtivos + 1
        }
      }
    }
    // console.log("Numero prj ativos: "+this.numeroAtivos)
    return this.numeroAtivos
  }

  numeroAtivos = 0;

  updateItem(i_p: number, i_a: number) { // METODO NAO UTILIZADO MAIS, SÓ FICA POR COMENTARIO, DEBUG e CONSULTAS
    // let n_prj= i_p*1;
    // let n_atv= i_a*1;
    //  console.log(n_prj + "    " + n_atv);
    //  console.log( this.atvProj["listaProjetos"][i_p]["NomeProjeto"]);
    //  console.log( "PRJ Ativo? "+this.atvProj["listaProjetos"][i_p]["projetoAtivo"]);
    //  console.log( this.atvProj["listaProjetos"][i_p]["listaAtividades"][i_a]["NomeAtividade"]);
    //  console.log( this.atvProj["listaProjetos"][i_p]["listaAtividades"][i_a]["ativo"]);
    //  console.log(this.numeroAtivos)
    //  console.log(this.range2)
    //  console.log(this.range3)
    //  this.fnumeroDeAtivos()
  }


  updateToogle(evento, isatived, prj, nome) {
    // console.log(evento);
    if (this.fab !== null) {
      this.fab.close();
    }
    //= this.numeroAtivos
    let textoMsg = "As atividades: "
    let textoMsgSingular = "A atividade "
    let temAtivos = false;
    let isSingular = true;
    if (!isatived) {
      prj = prj.map((itemLista) => {
        if (itemLista.ativo === true) {
          if (temAtivos === true) {
            isSingular = false;
            textoMsg = textoMsg + ", "
          }
          itemLista.ativo = false;
          itemLista.subatividades = [];
          temAtivos = true;
          textoMsg = textoMsg + itemLista.NomeAtividade;
          textoMsgSingular = textoMsgSingular + itemLista.NomeAtividade;
        }
        return itemLista;
      });
      textoMsg = textoMsg + " também foram desmarcadas junto com o projeto " + nome + ".";
      if (isSingular === true) {
        textoMsg = textoMsgSingular + " também foi desmarcada junto com o projeto " + nome + ".";
      }
      if (temAtivos) {
        let toast = this.toastCtrl.create({
          message: (textoMsg),
          duration: 10000
        });
        toast.present();
      }
      //console.log('zerou toogle');
      this.fnumeroDeAtivos()
      this.postDados();
      this.getListaAtividadesSemPreenchimento();
    }
    else {
      let tudoDesativado = true;
      prj = prj.map((itemLista) => {
        if (itemLista.ativo === true) {
          tudoDesativado = false;
        }
        return itemLista;
      });
      if (tudoDesativado) {
        // let toast = this.toastCtrl.create({
        //   message: ("Projeto " + nome + "  marcado. Para completar o lançamento é necessário marcar uma atividade."),
        //   duration: 3000
        // });
        //toast.present();
      }
    }
  }

  projetos: any[];
  getListaProjetos() {
    this.service.getListaProjetos().subscribe(
      data => this.projetos = data,
      err => console.log(err)
    );
  }

  doL() {
    // this.diaAnterior();
  }

  doR() {
    // this.diaProximo();
  }


  api: string = 'http://apps.automalogica.com.br:44444/apijava/r/';
 /*  api: string = 'http://localhost:8080/r/'; */

  public getListaAtividadesPro(user, data, projetos): any {
    let enviar = { user: user, data: data, projetos: projetos };

    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const url = this.api + 'ap/atividadesDia'
    return this.http.post(url, enviar, { headers: headers })
  }

/*   loading: any; */

  loading1: any;

  getListaAtividadesSemPreenchimento() {
    this.listahoras = [];
    this.totalhoras = 0;
    this.service.getUser()
    setTimeout(function(){
      this.service.getListaAtividadesSemPreenchimentoServiceProvider()
        .pipe(
          tap(
            val => {
            }
          )
      )
      .subscribe(
        data => {

          this.service.semPreenchimento = data;
        },
        err => console.log(err)
      );
     }.bind(this), 500);
  }

  navToPage2(event, it) {
    it = !it;
  }
  isSemProjetos() {
    let retorno: boolean = false;

    if (this.atvProj == null) {
      retorno = false
    } else {
      if (this.atvProj["listaProjetos"] == null) {
        retorno = false
      } else {
        if (this.atvProj["listaProjetos"].length === 0) {
          retorno = true
        }
      }
    }
    return retorno
  }


  showVaaalue(obj) {
    /* console.log(obj) */
    return "";
  }

  showVaaalue1(a) {
    return "";
  }

  getCor() {
    if (this.p1Ativo) {
      return "green";
    } else {
      return "red";
    }
  }

  projetosAtivos: number[];
  ionViewDidLoad() {
    this.storage.clear();
    Promise.all([
      this.storage.get("prjAtivos").then((data) => {
        if (data != null) {
          this.projetosAtivos = data;
          console.log('ENTREI COM CACHE')
          this.getListaAtividadesProjeto();
          this.typeConsultUser = 0;
          this.getIdUser(this.user, this.pass);
        } else {
          this.projetosAtivos = [];
          console.log('ENTREI SEM CACHE')
          this.atvProj = [];
          this.typeConsultUser = 1;
          this.getIdUser(this.user, this.pass);
        }
      })
    ]).then(value => {
      /* console.log('ENTEII AQUI')
      this.getListaAtividadesProjeto(); */
    }
    );
  }

  getIdUser(user, pass) {
    this.service.getIdUser(user, pass).subscribe((data: any) => {
      for (let i = 0; i < data.length; i++) {
        this.idUsuario = data[i]['id']
        this.service.userId = data[i]['id'];
        if (i == data.length - 1) {
          if (this.typeConsultUser == 1) {
            this.getListActivityPrjByuser();
          }
        }
      }
    });
  }

  loading: any;
  getListActivityPrjByuser() {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const url = this.api + 'ap/activitybyuser/'
    return this.http.get(url + this.idUsuario).subscribe((data: any) => {
      console.log(data)
      for (let i = 0; i < data.length; i++) {
        this.projetosAtivos.push(data[i]['idproject'])
        this.storage.set("prjAtivos", this.projetosAtivos);

        if (i == data.length - 1) {
          this.getListaAtividadesProjeto();
        }
      }

    });
  }

  getListaAtividadesProjeto() {
    this.atvProj = [];
    this.loading = this.load.create({
      content: 'Carregando...'
    });

    this.loading.present().then(() => {

      this.getListaAtividadesPro(this.user, this.dataDB, this.projetosAtivos)
      .pipe(
        tap(
          val => {
          }
        )
    )
        .subscribe(
          data => {
            this.atvProj = data;

            function compare(a, b) {
              if (a.NomeProjeto < b.NomeProjeto)
                return -1;
              if (a.NomeProjeto > b.NomeProjeto)
                return 1;
              return 0;
            }

            this.isDetalhado = this.atvProj["isDetalhado"];

            if ( this.isDetalhado === false ) {
              this.isBancoDeHoras=false;
            } else {
              this.isBancoDeHoras = this.atvProj["isBancoDeHoras"];
            }

            this.atvProj['listaProjetos'].sort(compare);
            this.loading.dismiss();
            this.fnumeroDeAtivos()
          },
          dataO => this.atvProj_original = dataO,
          err => console.log(err)
        );
    });
  }

  enviaSlack(user, timestamp) {

    const message = {
      channel: "#controle_horaslimite",
      attachments: [
          {
              author_name: user,
              color: 'danger',
              fields: {
                title: 'Data alteração: ' + moment(timestamp).format('DD/MM/YYYY')
              },
          }
      ]
    }
    console.log(message)
   //this.http.post(this.webHook, message, this.options).subscribe();
  }

  public postDados() {
    this.atvProj["Data"] = this.dataDB;
    this.atvProj["Usuario"] = this.user;
    this.atvProj["isDetalhado"] = this.isDetalhado;

    let dateequal = 0;

    if (this.isDetalhado === false) {
      this.atvProj["isBancoDeHoras"]=false;
    } else {
      this.atvProj["isBancoDeHoras"] = this.isBancoDeHoras;
    }


    for (let i = 0; i < this.service.semPreenchimento.length; i++) {
      if (moment(this.service.semPreenchimento[0]).format('YYYY-MM-DD') != moment(this.atvProj["Data"]).format('YYYY-MM-DD')) {
        dateequal = dateequal + 1;
      } else {
        dateequal = dateequal;
      }
    }

    if (dateequal == 0) {

    } else {
      console.log("MANDAR MENSAGEM NO SLACK")
      this.enviaSlack(this.atvProj["Usuario"], this.atvProj["Data"]);
    }

    let atvProjSend = this.atvProj;

    if (this.numeroAtivos == 1) {
      let i_p = this.arrAtv[0].indPrj
      let i_a = this.arrAtv[0].indAtv
      atvProjSend["listaProjetos"][i_p]["listaAtividades"][i_a]["porcentagem"] = 100;
    }
    if (this.numeroAtivos == 2) {
      let i_p = this.arrAtv[0].indPrj
      let i_a = this.arrAtv[0].indAtv
      atvProjSend["listaProjetos"][i_p]["listaAtividades"][i_a]["porcentagem"] = this.range2;
      i_p = this.arrAtv[1].indPrj
      i_a = this.arrAtv[1].indAtv
      atvProjSend["listaProjetos"][i_p]["listaAtividades"][i_a]["porcentagem"] = 100 - this.range2;
    }
    if (this.numeroAtivos == 3) {
      let i_p = this.arrAtv[0].indPrj
      let i_a = this.arrAtv[0].indAtv
      atvProjSend["listaProjetos"][i_p]["listaAtividades"][i_a]["porcentagem"] = this.range3.lower;
      i_p = this.arrAtv[1].indPrj
      i_a = this.arrAtv[1].indAtv
      atvProjSend["listaProjetos"][i_p]["listaAtividades"][i_a]["porcentagem"] = this.range3.upper - this.range3.lower;
      i_p = this.arrAtv[2].indPrj
      i_a = this.arrAtv[2].indAtv
      atvProjSend["listaProjetos"][i_p]["listaAtividades"][i_a]["porcentagem"] = 100 - this.range3.upper;
    }
    this.service.observableENVIAconteudoDIA.next(atvProjSend)
    //console.log(atvProjSend)
  }

  isDetalhado = false;
  isBancoDeHoras=false;
  isObsGeral = true;
  NotInicio = null;
  NotFinal = null;
  ObsGeral = '';


  getIsDetalhado() {

      let texto = "Ao confirmar a mudança para "

      if (this.isDetalhado === true) {
        texto = texto + "desativado"
        this.listHourTotal = [];
      } else {
        texto = texto + "ativado"
      }
        texto = texto + ", perderá as informações já preenchidas."

        let alert = this.alertCtrl.create({
        title: 'Tem certeza da mudança?',
        message: texto,
        buttons: [
            {
              text: 'Não',
              handler: () => {
                this.isDetalhado = !this.isDetalhado;
                this.postDados();
              }
            },
            {
              text: 'Sim',
              handler: () => {
                this.desativaSubAtividades();
                this.postDados();
              }
            }
          ]
      });
      alert.present();
  }

  private desativaSubAtividades(): any{
    this.listahoras = [];
    this.totalhoras = 0;
    // DESATIVA TODAS SUBATIVIDADES, ATIVIDADES E PROJETOS
    this.atvProj['listaProjetos'] = this.atvProj['listaProjetos'].map((prj) => {
      prj.listaAtividades = prj.listaAtividades.map((itemLista) => {
        prj.projetoAtivo = false;
        if (itemLista.ativo === true) {
          itemLista.ativo = false;
          itemLista.subatividades = [];
        }
        return itemLista;
      });

      return prj;
    });
  }

  isNulo(v) {
    if (v == null || v == '') {
      return true
    }
    return false;
  }



  /*public getIsCAE(){
   // this.isCAE=(this.isCAE);
    console.log("check isCAE " + this.isCAE);
    this.postDados();
  }
*/
  public getIsBancoDeHoras(){
    this.isBancoDeHoras=(this.isBancoDeHoras);
    console.log("check isBancoDeHoras " + this.isBancoDeHoras);
    this.postDados();
  }



  dataValidaNoite(i, f) {
    let ini = moment(i, 'HH:mm');
    let fin = moment(f, 'HH:mm');
    let meiaNoite = moment('23:59', 'HH:mm');

    let isInicioMenorMeiaNoite = meiaNoite.diff(ini, 'minutes') > 0;
    let isFinalMenorMeiaNoite = meiaNoite.diff(fin, 'minutes') > 0;

    let dif = fin.diff(ini, 'minutes')
    if ((isInicioMenorMeiaNoite && isFinalMenorMeiaNoite) || (!isInicioMenorMeiaNoite && !isFinalMenorMeiaNoite)) {
      if (dif > 0) {
        return true;
      }
    }
  }
  dataValida(i, f) {
    let ini = moment(i, 'HH:mm');
    let fin = moment(f, 'HH:mm');
    let dif = fin.diff(ini, 'minutes')
    if (dif > 0) {
      return true;
    }
    return false;
  }

  subAtividades = [];
  addAtv() {
    this.subAtividades.push("");
    console.log(this.subAtividades);
  }

  /*  listaMsg = [
          {title: 'Título da notificação 1',text: '1 -> Mensagem de notificação de problema em equipamento ou de disparo de alguma proteção', timestamp: '2017-09-14', icon: 'white', color:'cor1'},
          {title: 'Título da notificação 2',text: '2 -> Mensagem de notificação de problema em equipamento ou de disparo de alguma proteção', timestamp: '2017-09-10', icon: 'warn', color:'cor2'}
      ]; */

  verificaHoras(): any {
    //throw new Error("Method not implemented.");
  }

  formataDataInteira(data) {
    return moment(data).format('LLL')
  }

  diferencaTempo(data) {
    let tempoFormatado = '';

    if (moment().diff(data, 'minutes') > 1) {
      tempoFormatado = moment().diff(data, 'hours') + ' minutos atrás'
    }
    if (moment().diff(data, 'hours') > 1) {
      tempoFormatado = moment().diff(data, 'hours') + ' horas atrás'
    }
    if (moment().diff(data, 'days') > 1) {
      tempoFormatado = moment().diff(data, 'days') + ' dias atrás'
    }
    if (moment().diff(data, 'years') > 1) {
      tempoFormatado = moment().diff(data, 'days') + ' anos atrás'
    }

    return tempoFormatado;
  }



}


export class Notification {
  constructor(
    public title: string,
    public text: string,
    public timestamp: string,
    public icon: string,
    public color: string) {
  }

}
