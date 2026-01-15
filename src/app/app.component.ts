import { Component } from '@angular/core';
import { BuiltInComponent } from './reactive-built-in/built-in.component';
import { CustomComponent } from './reactive-custom/custom.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [BuiltInComponent, CustomComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {}
