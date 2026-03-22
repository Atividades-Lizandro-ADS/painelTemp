import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-painelbutton',
  imports: [CommonModule],
  templateUrl: './painelbutton.html',
  styleUrl: './painelbutton.scss',
})
export class Painelbutton {
  @Output() clicado = new EventEmitter<void>();
}
