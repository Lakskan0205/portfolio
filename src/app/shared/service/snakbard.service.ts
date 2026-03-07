import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root',
})
export class SnakbardService {
  constructor(private readonly snackBar: MatSnackBar) {}

  showCopiedMessage(text: string): void {
    this.snackBar.open(`${text} copied`, 'Close', {
      duration: 2500,
      horizontalPosition: 'center',
      verticalPosition: 'bottom',
    });
  }
}
