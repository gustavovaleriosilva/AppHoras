import { Injectable } from '@angular/core';
import 'rxjs/add/operator/map';
import { Storage } from '@ionic/storage';
import { HttpClient, HttpHeaders } from '../../node_modules/@angular/common/http';
import { tap, debounceTime, retryWhen, delay } from '../../node_modules/rxjs/operators';
import { Subject } from '../../node_modules/rxjs/Subject';

@Injectable()
export class ServiceProvider {

  public observableENVIAconteudoDIA = new Subject();

  public listaDurationHour = [];
  public sumHours = 0;
  public userId = 0;
  public datechoose = '';
  public listuser = [];

  constructor(
    public http: HttpClient,
    public storage: Storage
  ) {

    this.semPreenchimento = [];

    this.observableENVIAconteudoDIA
      .pipe(
        debounceTime(2000)
      )
      .subscribe((parans) => {
        this.postAtividade(parans)
          .subscribe((response: String) => {

            this.getListaAtividadesSemPreenchimentoServiceProvider()
            .pipe(
              tap(
                val => {
                }
              ),
          )
          .subscribe(
            data => {
              this.semPreenchimento = data;
            },
            err => console.log(err)
          );
          }
            ,
            err => {
            },
        );
      }
    );
  }

  getUser(){
      this.storage.get("user").then((data)=> {
        this.usuario = data;
      }) ;
    }


  ngOnInit() {

    this.storage.get("user").then((data) => {
      this.usuario = data;
    });
    this.storage.get("pass").then((data) => {
      this.senha = data;
    });
  }

  api: string = 'http://apps.automalogica.com.br:44444/apijava/r/';
  /* api: string = 'http://localhost:8080/r/'; */
  res: any;
  data: any;
  public isLogged: boolean = false;
  public usuario: string;
  public senha: string;
  nomeEndpoint: string;

  public get(): any {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const url = this.api + 'usuario/lista'
    return this.http.get(url, { headers: headers })
      .pipe(
        tap(
          val => {
          },
        )
    )
  }

  public getActualDate() {
    this.nomeEndpoint = 'ap/currentdate';
    console.log(this.api + this.nomeEndpoint)
     return this.http.get(this.api + this.nomeEndpoint).pipe(
    );
  }


  public postcurrentdate(appdate) {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const url = this.api + 'ap/currentdate'
    return this.http.post(url, appdate, { headers: headers })
      .pipe(
        tap(
          val => {
          }
        )
    )
  }

  public gethoraslimite(projeto) {
    this.nomeEndpoint = 'horaslimite/' + projeto;
     return this.http.get(this.api + 'usuario/' + this.nomeEndpoint).pipe(
    );
  }


  public getIdUser(user, pass) {
    this.nomeEndpoint = 'loginUser/' + user + '/' + pass;
     return this.http.get(this.api + 'usuario/' + this.nomeEndpoint).pipe(
    );
  }


  public getListaAtividadesSemPreenchimentoServiceProvider(): any {
    let enviar = this.usuario;
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const url = this.api + 'ap/atividadesSemPreenchimento'
    return this.http.post(url, enviar, { headers: headers })
  }


  public addPrjByUser(iduser, idprj, status) {
    let parans = {'iduser': iduser, 'idprj': idprj, 'status': status}
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const url = this.api + 'ap/addprjbyuser'
    console.log(url)
    return this.http.post(url, parans, { headers: headers })
  }

  public postData(parans) {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const url = this.api + 'usuario/add'
    return this.http.post(url, parans, { headers: headers })
      .pipe(
        tap(
          val => {
          }
        )
    )
  }

  public isValidUser(parans) {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const url = this.api + 'usuario/login'
    return this.http.post(url, parans, { headers: headers })
      .pipe(
        tap(
          val => {

          }
        )
    )
  }

  semPreenchimento: any;

  tentativasEnvioExcedidas = false;
  public postAtividade(parans) {
    this.tentativasEnvioExcedidas = false;
    let vez = 5;
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const url = this.api + 'ap/add'
    return this.http.post(url, parans, { headers: headers })
      .pipe(
        tap(() => console.log("HTTP request executed MANDOU!")),
        retryWhen(errors => {
          return errors
            .pipe(
              delay(2000),
              tap(() => {
                vez = vez - 1;
                if (vez == 0) {
                  this.tentativasEnvioExcedidas = true;
                  throw new Error('tentativas excedidas!');
                }
              }),
          );
        },
        ),
    )
  }

  public getListaAtividadesPro(id): any {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const url = this.api + 'ap/atividadesDia'
    return this.http.post(url, '[' + id + ']', { headers: headers })
      .pipe(
        tap(
          val => {
          }
        )
    )
  }

  public getListaProjetos(): any {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const url = this.api + 'proj/lista'
    return this.http.post(url, '[ ]', { headers: headers })
      .pipe(
        tap(
          val => {
          }
        )
    )
  }

  public addAuthUserChangeHourByDate(iduser, status) {
    let parans = {'iduser': iduser, 'status': status}
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const url = this.api + 'ap/authusertochangehour'
    return this.http.post(url, parans, { headers: headers })
  }

  public checkAuthUserChangeHourByDate(iduser) {
    let parans = {'iduser': iduser}
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const url = this.api + 'ap/checkauthusertochangehour'
    return this.http.post(url, parans, { headers: headers })
  }
}
