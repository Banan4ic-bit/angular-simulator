import { Component } from '@angular/core';
import './training';
import { Color } from '../enums/Color';
import { Collection } from './collection';
import { IProgramm } from '../interfaces/IProgramms';
import { FormsModule } from '@angular/forms';
import { RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {

  companyName: string = 'РУМТИБЕТ';
  selectedLocation: string = '';
  inputDate: string = '';
  selectedMembers: string = '';
  displayValue: string = '';
  numberClicker: number = 0;
  activeWidget: 'date' | 'clicker' = 'clicker';
  liveText: string = '';
  isLoading: boolean = true;
  intervalId: number | null = null;
  IMAGES_PATH: string = 'images/';

  programms: IProgramm[] = [
    {
      id: 1,
      title: 'Опытный гид',
      iconPath: `${this.IMAGES_PATH}guide-icon.svg`,
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.', 
    },
    {
      id: 2,
      title: 'Безопасный поход',
      iconPath: `${this.IMAGES_PATH}safety-icon.svg`,
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.', 
    },
    {
      id: 3,
      title: 'Лояльные цены',
      iconPath: `${this.IMAGES_PATH}price-icon.svg`,
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.', 
    }
  ]

  constructor() {
    this.saveLastVisit();
    this.saveVisitCount();
    this.testCollection();
    this.startLoading();
  }
  
  isColorSelected(color: Color): boolean {
    return [Color.BLUE, Color.RED, Color.GREEN].includes(color);
  }

  saveLastVisit(): void {
    const date: Date = new Date();
    localStorage.setItem('LastVisit', date.toLocaleString());
  }

  saveVisitCount(): void {
    const visitCountKey: string = 'LastVisitCount';
    const visitCount: string | null = localStorage.getItem(visitCountKey);
    let newVisitCount: number;
    if(visitCount === null) {
      newVisitCount = 1;
    } else {
      newVisitCount = Number(visitCount) + 1;
    }
    localStorage.setItem(visitCountKey, newVisitCount.toString());
  }

  testCollection(): void {
    const numbers: Collection<number> = new Collection<number>([10, 20, 30, 40, 20]);
    numbers.replaceElement(20, 100)
    numbers.deleteCertainElement(20);

    const products: Collection<string> = new Collection<string>(['apple', 'banana', 'cherry']);
    products.replaceElement('apple', 'pine');
    products.deleteCertainElement('cherry');
  }

  findProgramm(): boolean {
   return (!this.selectedLocation || !this.inputDate || !this.selectedMembers);
  }

  incrementCounter(): void {
    this.numberClicker += 1;
  }

  decrementCounter(): void {
    if (this.numberClicker > 0) {
      this.numberClicker -= 1;
    }
  }

  isBtnDisabled(): boolean {
    return(this.numberClicker === 0); 
  }

  showDate(): void {
    if (this.intervalId === null) {
      this.intervalId = setInterval(() => {
      this.displayValue = new Date().toString();
      }, 1000)
    }
  }

  showClicker(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    
    this.displayValue = this.numberClicker.toString();
  }

  toggleWidget(widget: 'date' | 'clicker'): void {
    this.activeWidget = widget;
  }

  startLoading(): void {
    setTimeout(() => {
      this.isLoading = false;
    },2000)
  }
}