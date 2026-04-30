import {Observable} from 'rxjs';
//Observable = stream of data
const observable = new Observable<string>(function(subscriber) {

    console.log("Observable Execution Started");

    subscriber.next("Sandeep");

    subscriber.next("Karan");

   

    subscriber.complete();

});


//now i can make subscriber for observables

observable.subscribe(function(value) {

    console.log("Subscriber 1:", value);

});
// one more user is subscribing at line no 26
observable.subscribe(function(value) {

    console.log("Subscriber 2:", value);

});