import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';

// Validación personalizada y parametrizable (requisito 7)
function minLengthCustom(min: number) {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value || '';
    return value.length >= min ? null : { minLengthCustom: { required: min, actual: value.length } };
  };
}

@Component({
  selector: 'app-item-form',
  templateUrl: './item-form.component.html'
})
export class ItemFormComponent {

  // Requisito 1: EventEmitter decorado con @Output
  @Output() itemCreado = new EventEmitter<{ name: string; description: string }>();

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    // Requisito 4: formBuilder configura formGroup con al menos 2 campos
    this.form = this.fb.group({
      name: ['', [Validators.required, minLengthCustom(3)]],        // requisito 7
      description: ['', Validators.required]
    });
  }

  enviar() {
    if (this.form.valid) {
      this.itemCreado.emit(this.form.value);
      this.form.reset();
    }
  }
}