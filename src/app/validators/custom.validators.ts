import { AbstractControl, ValidationErrors } from '@angular/forms';

export class CustomValidators {

  static required(control: AbstractControl): ValidationErrors | null {
    return control.value ? null : { required: true };
  }

  static email(control: AbstractControl): ValidationErrors | null {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(control.value) ? null : { email: true };
  }

  static minLength(length: number) {
    return (control: AbstractControl): ValidationErrors | null => {
      return control.value && control.value.length >= length
        ? null
        : { minLength: true };
    };
  }

  static phone(control: AbstractControl): ValidationErrors | null {
    return /^[0-9]{10}$/.test(control.value)
      ? null
      : { phone: true };
  }
}
