import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CustomRegex } from './shared/const/CustomRegex';
import { EmpIdValidator } from './shared/Validators/empIdValidators';
import { count } from 'rxjs';
import { Icountry } from './shared/model/Icountry';
import { COUNTRIES_META_DATA } from './shared/const/country';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  title = 'reactive-form-1';
  signUpForm!: FormGroup;
  gendersArr  = ['Female','Male','Others']
  countryArr : Icountry[] = COUNTRIES_META_DATA

  ngOnInit(): void {
    this.signUpForm = new FormGroup({
      userName: new FormControl(null, [ Validators.required,Validators.pattern(CustomRegex.onlyText),Validators.minLength(5),Validators.maxLength(10),]),
      email : new FormControl(null,[Validators.required , Validators.pattern(CustomRegex.email),  ]),
      empId : new FormControl(null,[Validators.required, EmpIdValidator.isEmpIdValid]),
      gender : new FormControl("Female"),
      currentAddress : new FormGroup({
        country : new FormControl('India'),
        state : new FormControl(null),
        city : new FormControl(null),
        pinCode : new FormControl(null)
      }),
      permentAddress : new FormGroup({
        country : new FormControl('India'),
        state : new FormControl(null),
        city : new FormControl(null),
        pinCode : new FormControl(null)
      })
    });
    console.log(this.signUpForm);
  }

  onAdd() {
    console.log(this.signUpForm);
  }

  userName() {
    return this.signUpForm.get('userName') as FormControl;
  }

  get f() {
    return this.signUpForm.controls;
  }
}
