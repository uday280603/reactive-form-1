import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { CustomRegex } from './shared/const/CustomRegex';
import { EmpIdValidator } from './shared/Validators/empIdValidators';
import { Icountry } from './shared/model/Icountry';
import { COUNTRIES_META_DATA } from './shared/const/country';
import { EmailValidator } from './shared/Validators/emailIdValidatores';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  title = 'reactive-form-1';
  signUpForm!: FormGroup;
  gendersArr = ['Female', 'Male', 'Others'];
  countryArr: Icountry[] = COUNTRIES_META_DATA;
  userDetails = {
    userName: 'Ronak',
    email: 'ronak@gmail.com',
    empId: 'A123',
    gender: 'Male',

    currentAddress: {
      country: 'India',
      state: 'Maharashtra',
      city: 'Udgir',
      pinCode: '413517',
    },

    permentAddress: {
      country: 'India',
      state: 'Maharashtra',
      city: 'Udgir',
      pinCode: '413517',
    },

    isAddSame: true,

    skills: ['Angular', 'TypeScript', 'Java', 'Spring Boot'],

    dependents: [
      {
        fullName: 'Sai Pinnalwar',
        relationShip: 'Brother',
        citizenShip: 'Indian',
        isTravlingWithYou: true,
      },
      {
        fullName: 'Arjun Kokne',
        relationShip: 'Brother',
        citizenShip: 'Indian',
        isTravlingWithYou: false,
      },
    ],

    password: 'Ronak@123',
    confirmPassword: 'Ronak@123',
  };

  ngOnInit(): void {
    this.createSigunUpForm();
    this.isAddSameHandler();
    this.onSkillAdd();
    this.addDependent();
    this.permentAddressHandler();
    this.setConfirmPasswordState();
    this.f['confirmPassword'].valueChanges.subscribe((confirmPasswordValue) => {
      let passValue = this.f['password'].value;
      if (passValue === confirmPasswordValue) {
        this.f['confirmPassword'].setErrors(null);
      } else {
        this.f['confirmPassword'].setErrors({
          passMissMatch: `Value of password and confirm password should be same..!`,
        });
      }
    });
  }

  setConfirmPasswordState() {
    this.f['password'].valueChanges.subscribe((val) => {
      if (this.f['password'].valid) {
        this.f['confirmPassword'].enable();
      } else {
        this.f['confirmPassword'].disable();
        this.f['confirmPassword'].reset();
      }
    });
  }

  permentAddressHandler() {
    this.f['isAddSame'].valueChanges.subscribe((val) => {
      if (val) {
        let currAddress = this.f['currentAddress'].value;
        this.f['permentAddress'].patchValue(currAddress);
        this.f['permentAddress'].disable();
      } else {
        this.f['permentAddress'].reset();
        this.f['permentAddress'].enable();
      }
    });
  }
  isAddSameHandler() {
    this.f['currentAddress'].valueChanges.subscribe((res) => {
      console.log(res);
      if (this.f['currentAddress'].valid) {
        this.f['isAddSame'].enable();
      } else {
        this.f['isAddSame'].disable();
        this.f['isAddSame'].reset();
      }
    });
  }

  createSigunUpForm() {
    this.signUpForm = new FormGroup({
      userName: new FormControl(null, [
        Validators.required,
        Validators.pattern(CustomRegex.onlyText),
        Validators.minLength(5),
        Validators.maxLength(25),
      ]),
      email: new FormControl(
        null,
        [Validators.required, Validators.pattern(CustomRegex.email)],
        [EmailValidator.isEmailExist],
      ),
      empId: new FormControl(null, [
        Validators.required,
        EmpIdValidator.isEmpIdValid,
      ]),
      gender: new FormControl('Female'),
      currentAddress: new FormGroup({
        country: new FormControl('India'),
        state: new FormControl(null, Validators.required),
        city: new FormControl(null, Validators.required),
        pinCode: new FormControl(null, Validators.required),
      }),
      permentAddress: new FormGroup({
        country: new FormControl('India'),
        state: new FormControl(null),
        city: new FormControl(null),
        pinCode: new FormControl(null),
      }),
      isAddSame: new FormControl({ value: false, disabled: true }),
      skills: new FormArray([]),
      dependents: new FormArray([]),
      password: new FormControl(null, [
        Validators.required,
        Validators.pattern(CustomRegex.password),
      ]),
      confirmPassword: new FormControl({ value: null, disabled: true }),
    });
    console.log(this.signUpForm);
  }

  onAdd() {
    // console.log(this.signUpForm);
    // console.log(this.signUpForm.value); // it does not give disable values
    console.log(this.signUpForm.getRawValue()); //it gives disable values also
    if (this.signUpForm.invalid) {
      this.signUpForm.markAllAsTouched();
      return;
    } else {
      console.log(this.signUpForm.errors);
    }
  }

  userName() {
    return this.signUpForm.get('userName') as FormControl;
  }

  get f() {
    return this.signUpForm.controls;
  }

  get skillsArr() {
    return this.signUpForm.get('skills') as FormArray;
  }
  get dependentArr() {
    return this.signUpForm.get('dependents') as FormArray;
  }

  onSkillAdd() {
    if (this.skillsArr.valid && this.skillsArr.length < 5) {
      let skillControl = new FormControl(null, Validators.required);
      this.skillsArr.push(skillControl);
    }
  }

  onSkillRemove(i: number) {
    // console.log(i);
    this.skillsArr.removeAt(i);
  }

  addDependent() {
    let dependent = new FormGroup({
      fullName: new FormControl(null, Validators.required),
      relationShip: new FormControl(null, Validators.required),
      citizenShip: new FormControl(null, Validators.required),
      isTravlingWithYou: new FormControl(null, Validators.required),
    });
    this.dependentArr.push(dependent);
  }

  onDependentRemove(i: number) {
    this.dependentArr.removeAt(i);
  }

  onedit() {
    this.signUpForm.patchValue(this.userDetails);
    this.skillsArr.clear();
    this.userDetails.skills.forEach((skill) => {
      let control = new FormControl(skill);
      this.skillsArr.push(control);
    });
    this.dependentArr.clear();
    this.userDetails.dependents.forEach((dependent) => {
      let dependentGroup = new FormGroup({
        fullName: new FormControl(dependent.fullName),
        relationShip: new FormControl(dependent.relationShip),
        citizenShip: new FormControl(dependent.citizenShip),
        isTravlingWithYou: new FormControl(dependent.isTravlingWithYou),
      });
      this.dependentArr.push(dependentGroup);
    });
  }
}
