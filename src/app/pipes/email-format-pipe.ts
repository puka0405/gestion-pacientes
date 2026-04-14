import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'emailFormat',
  standalone: true
})
export class EmailFormatPipe implements PipeTransform {
  transform(email: string): boolean {
    if (!email) return false;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  }
}