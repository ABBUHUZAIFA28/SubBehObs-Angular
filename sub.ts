import { Subject } from 'rxjs';

// // Create Subject

// const subject = new Subject<string>();



// // Subscriber 1

// subject.subscribe(function(value) {

//     console.log("Subscriber 1:", value);

// });

// // Emit values

// subject.next("Sandeep");

// subject.next("Karan");

// // Subscriber 2 joins late

// subject.subscribe(function(value) {

//     console.log("Subscriber 2:", value);

// });

// subject.next("Huzaifa");


const sub = new Subject<string>();

sub.subscribe({
    next : (value) =>{
        console.log("subscriber1 : " , value);
    }
})

sub.next("Hello");

sub.next("Abbu");