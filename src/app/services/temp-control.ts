import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TempControl {
  private temperaturaS = new BehaviorSubject<number>(30);
  temperatura$ = this.temperaturaS.asObservable();

  aumentar() {
    this.temperaturaS.next(this.temperaturaS.value+10);
  }

  diminuir() {
    this.temperaturaS.next(this.temperaturaS.value-10);
  }
}
