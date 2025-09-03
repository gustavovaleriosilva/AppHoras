import { Component } from '@angular/core';
import { NavController, NavParams } from 'ionic-angular';
import { Platform } from 'ionic-angular';
import { AlertController } from 'ionic-angular';
import * as moment from 'moment';
import 'moment/locale/pt-br';
/*
  Generated class for the Timeline page.

  See http://ionicframework.com/docs/v2/components/#navigation for more info on
  Ionic pages and navigation.
*/
@Component({
	selector: 'page-timeline',
	templateUrl: 'timeline.html'
})
export class TimelinePage {
	listaMsg = new Array();
	constructor(
		public navCtrl: NavController,
		public navParams: NavParams,
		public plt: Platform,
		public alertCtrl: AlertController
	) {
		//moment.lang(navigator.language)
		//listaMsg.
		//this.listaMsg.push(new Notification("tit", "texto", "2017-09-14", "white", "cor1"));
		this.listaMsg.push({ title: 'Título da notificação 1', text: '1 -> Mensagem de notificação de problema em equipamento ou de disparo de alguma proteção', timestamp: '2017-09-14', icon: 'white', color: 'cor1' });
		this.listaMsg.push({ title: 'Título da notificação 2', text: '2 -> Mensagem de notificação de problema em equipamento ou de disparo de alguma proteção', timestamp: '2017-09-10', icon: 'warn', color: 'cor2' });
		this.listaMsg.sort(function (obj1, obj2) {
			// Ascending: first age less than the previous
			return (-1) * moment(obj1.timestamp).diff(moment(obj2.timestamp), 'seconds');
		});
	}

	isCore() {
		return this.plt.is('core')
	}
  isDetalhado = false;
  //isCAE=false;
  isBancoDeHoras=false;
	isObsGeral = true;
	NotInicio = null;
	NotFinal = null;
	ObsGeral = '';

	isNulo(v) {
		if (v == null || v == '') {
			return true
		}
		return false;
	}

	showPrompt() {

		if (this.isObsGeral) {

			let prompt = this.alertCtrl.create({
				title: 'Atividade',
				subTitle: 'Preencha o horário inicial e final',
				message: "",
				inputs: [
					{
						name: 'inicial',
						placeholder: 'Horário inicial',
						type: 'time'
					},
					{
						name: 'final',
						placeholder: 'Horário final',
						type: 'time'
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
							console.log('Saved clicked');
							console.log(data);
							data.obs = this.ObsGeral;
							this.subAtividades.push(data);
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
						name: 'inicial',
						placeholder: 'Horário inicial',
						type: 'time'
					},
					{
						name: 'final',
						placeholder: 'Horário final',
						type: 'time'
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
							console.log('Cancel clicked');
						}
					},
					{
						text: 'Registra',
						handler: data => {
							console.log('Saved clicked');
							console.log(data);
							this.subAtividades.push(data);
						}
					}
				]
			});
			prompt.present();
		}
	}

	NaoTemSubatividades(){
		return (this.subAtividades.length==0)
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


	ionViewDidLoad() {
		console.log('ionViewDidLoad TimelinePage');
	}

	/*  listaMsg = [
					{title: 'Título da notificação 1',text: '1 -> Mensagem de notificação de problema em equipamento ou de disparo de alguma proteção', timestamp: '2017-09-14', icon: 'white', color:'cor1'},
					{title: 'Título da notificação 2',text: '2 -> Mensagem de notificação de problema em equipamento ou de disparo de alguma proteção', timestamp: '2017-09-10', icon: 'warn', color:'cor2'}
			]; */

	deleteSubAt(item) {

    this.subAtividades.splice(item, 1);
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
