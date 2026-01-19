import { Component, EventEmitter, Input, Output, OnChanges } from '@angular/core';
import { Cliente } from '../../core/models/cliente.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.css']
})
export class ModalComponent implements OnChanges {
  @Input() cliente: Cliente | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<Cliente>();

  model: Cliente = {
    customerId: 0, personId: 0, name: '', gender: '', age: 0, identification: '', address: '', phone: '', password: '', status: true
  };
  error = '';
  cedulaInvalida = false;

  ngOnChanges() {
    this.model = this.cliente ? { ...this.cliente } : {
      customerId: 0, personId: 0, name: '', gender: '', age: 0, identification: '', address: '', phone: '', password: '', status: true
    };
  }

  guardar() {
    if (!this.model.name || !this.model.identification) {
      this.error = 'Nombre e identificación son obligatorios';
      return;
    }
    if (this.cedulaInvalida) {
      this.error = 'Cédula inválida';
      return;
    }
    this.error = '';
    this.save.emit(this.model);
  }

  onIdentificationChange(value: string) {
    this.cedulaInvalida = value ? !this.validateCedula(value) : false;
  }

  validateCedula(cedula: string): boolean {
    if (!cedula) return false;
    const ced = cedula.replace(/\D/g, '');
    if (ced.length !== 10) return false;
    
    const province = parseInt(ced.substring(0, 2), 10);
    if (isNaN(province) || province < 1 || province > 24) return false;

    const thirdDigit = parseInt(ced.charAt(2), 10);
    if (isNaN(thirdDigit) || thirdDigit >= 6) return false;

    const coefficients = [2, 1, 2, 1, 2, 1, 2, 1, 2];
    let total = 0;
    for (let i = 0; i < 9; i++) {
      let val = parseInt(ced.charAt(i), 10) * coefficients[i];
      if (val >= 10) val -= 9;
      total += val;
    }
    const checkDigit = parseInt(ced.charAt(9), 10);
    const computed = (10 - (total % 10)) % 10;
    return computed === checkDigit;
  }
}
