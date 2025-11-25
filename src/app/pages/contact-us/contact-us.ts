import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";

@Component({
  selector: 'app-contact-us',
  imports: [ReactiveFormsModule],
  templateUrl: './contact-us.html',
  styleUrl: './contact-us.scss',
})
export class ContactUs {
form: FormGroup = new FormGroup({
  name: new FormControl("", Validators.required),
  email: new FormControl("", [ Validators.required, Validators.email ]),
  message: new FormControl("", Validators.minLength(2))
})
send() {
  console.log(this.form.value, this.form)
  this.form.markAsDirty()
}
}
