import { BehaviorSubject } from 'rxjs';

// Create BehaviorSubject with initial value

const subject = new BehaviorSubject<string>("initial value");

// Subscriber 1

subject.subscribe(function(value) {

    console.log("Subscriber 1:", value);

});

// Emit values

subject.next("Sandeep");

subject.next("Karan");

// Subscriber 2 joins late

subject.subscribe(function(value) {

    console.log("Subscriber 2:", value);

});

// Emit more values

subject.next("Rahul");