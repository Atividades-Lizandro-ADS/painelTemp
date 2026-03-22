import { Component } from '@angular/core';
import { TempControl } from '../../services/temp-control';

@Component({
  selector: 'app-aviso',
  imports: [],
  templateUrl: './aviso.html',
  styleUrl: './aviso.scss',
})
export class Aviso {
  temperatura:number =0;

  constructor(private tempControl: TempControl){
    this.tempControl.temperatura$.subscribe(
      valor =>{
        this.temperatura=valor;
      }
    );
  }
}
