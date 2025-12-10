import { Component } from '@angular/core';
import { CounterState } from '../states/counter.state';
import { Store } from '@ngrx/store';
import { customIncrement, toggleCustomInput } from '../states/counter.action';

@Component({
  selector: 'app-custom-input',
  templateUrl: './custom-input.component.html',
  styleUrl: './custom-input.component.css'
})
export class CustomInputComponent {

  constructor(private store: Store<{counter: CounterState}>) { }

  customValue: number = 0;
  showInputBox: boolean = false;
  
  ngOnInit() {
    this.store.select('counter').subscribe(data => {
      this.showInputBox = data.toggleCustomInput;
    });
  }

  addCustomeValue() {
    this.store.dispatch(customIncrement({value: Number(this.customValue)}) );
  }

  toggleInputBox() {
    this.store.dispatch(toggleCustomInput());
  }
}
