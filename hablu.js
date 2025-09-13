// var a = "1";
// console.log(a);

// single ' ' or duble cotecion " " er bitore jai dibo sob string dekhabe

// var stringType ='emon';
// console.log(typeof stringType);

// single ' ' or duble cotecion " " na diye likhle ta number type means intizar hobe

// var numType = 10;
// console.log=(typeof numType);

// bulian type e hoy true hobe na hoy false hobe

// var BoolType = true ;
// console.log(typeof BoolType);


// text uppercase or lowercase korar jonno variable-name.toUpperCase() or variable-name.tolowerCase() dite hobe

var efa =
  "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasssssssssssssssdddddddddd";
console.log(efa.toUpperCase());

// kono program problem hoy sethi output jate na dekha jay or na kaj kore tai variable-name.split("asad") use kora hoy

var frnd = "asad , emon , minhaz , arman";
console.log(frnd.split("asad"));

// variable-name.indexOf("word") diye seti koto tomo position e ase ta jana jabe

var sand = "asaD , emon , minhaz , arman";
console.log(sand.indexOf("D"));

var num1 = 55;
var num2 = 99;
var numa = num1+num2;
console.log(numa);

// parse(var-name) aita diye string ta intizer hobe

// parseInt(var-name) int e kono doshomic or float number nibe na

var num3 = "55.888";
var num4 = 99;
num3 = parseInt(num3);
var numb = num3+num4;
console.log(numb);

// parseFloat(var-name) Float e doshomic number nibe

var num5 = "55.5665";
var num6 = 99;
num5 = parseFloat(num5);
var numc = num5+num6;
console.log(numc);

// number type means intzer type theke string type neoyar jonno 

var num7 = 55;
var num8 = 99;
num7 = " " + num7;
console.log(num7+num8);


var num9 = 65;
var num10 = 20;
var nume = num9 - num10;
console.log(nume);

var num11 = 6;
var num12 = 20;
var numf = num11 * num12;
console.log(numf);

var num13 = 63;
var num14 =7 ;
var numg = num13 / num14;
console.log(numg);

var num15 = 25;
var num16 = 20;
var numh = num15 % num16;
console.log(numh);

// sum=math.absolutue ba abs dile negative number positive dekhabe output e

var num17 = 5;
var num18 = 12;
var numi = num17 - num18;
var sum = Math.abs(numi);
console.log(sum);

// math.round er kaj holo doshomic por 5 thakle main number badai dey or doshomic er por jodi 4 thake se main number baday na

var num19 = 5.59;
var sum = Math.round(num19);
console.log(sum);

// math. celing ba ceil er kaj holo always number badiye purno number dekhabe ba uppore tulbe

var num20 = 0.0001;
var sum = Math.ceil(num20);
console.log(sum);

// math.floor er kaj holo always doshomic number komiye dekhabe ba doshomic number count korbe na

var num21 = 3.5566;
var sum = Math.floor(num21);
console.log(sum);

// math.rendom er kaj holo always doshomic number different output e dekhabe and always 1 er nice thakbe

var lotary = Math.random();
console.log(lotary);