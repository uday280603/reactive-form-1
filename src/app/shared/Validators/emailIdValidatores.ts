import { AbstractControl, ValidationErrors } from '@angular/forms';
import { Observable } from 'rxjs';

export class EmailValidator {
 static isEmailExist(
    control: AbstractControl,
  ): Promise<ValidationErrors | null> | Observable<ValidationErrors | null> {
    let val = control.value as string;
    const promise = new Promise<ValidationErrors | null>((resolve, reject) => {
      setTimeout(() => {
        if (val === 'ro@gmail.com') {
          resolve({
            emailIdExist: `This email id is allready in use..!`,
          });
        } else {
          resolve(null);
        }
      }, 2500);
    });
    return promise;
  }
}
