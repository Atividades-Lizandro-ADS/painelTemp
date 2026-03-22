import { Component } from '@angular/core';
import { Aviso } from '../aviso/aviso';
import { TempControl } from '../../services/temp-control';
import { Painelbutton } from '../painelbutton/painelbutton';
import { AsyncPipe, NgClass } from '@angular/common';
import { Observable } from 'rxjs';
@Component({
  selector: 'app-painel',
  imports: [Aviso, Painelbutton, AsyncPipe, NgClass],
  templateUrl: './painel.html',
  styleUrl: './painel.scss',
})
export class Painel {
  temperatura$!:Observable<number>;
  constructor(private tempControl: TempControl) {
    this.temperatura$ = this.tempControl.temperatura$;
  }
  aumentar(){
    this.tempControl.aumentar()
  }

  diminuir(){
    this.tempControl.diminuir()
  }

}
