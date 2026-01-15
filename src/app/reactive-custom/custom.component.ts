import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CustomValidators } from '../validators/custom.validators';

@Component({
  selector: 'app-custom',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './custom.component.html'
})
export class CustomComponent {

  customForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.customForm = this.fb.group({
      firstName: ['', CustomValidators.required],
      lastName: ['', CustomValidators.required],
      email: ['', CustomValidators.email],
      password: ['', CustomValidators.minLength(6)],
      address: ['', CustomValidators.required],
      city: ['', CustomValidators.required],
      state: ['', CustomValidators.required],
      contact: ['', CustomValidators.phone]
    });
  }

  submit() {
    console.log(this.customForm.value);
  }
}
