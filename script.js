//  1 Math Object (მათემატიკური ობიექტი)

// JavaScript-ში `Math` არის Built-in ობიექტი, 
// რომელიც გვაძლევს მათემატიკურ ფუნქციებს.

//  Math არ არის constructor — `new Math()` არ იწერება!



//  Math.pow(base, exponent)


Math.pow(2, 3) // 8


//  2³

// თანამედროვე ჩანაცვლება:


// 2 ** 3 // 8


// Best Practice: გამოიყენე `**`, რადგან უფრო თანამედროვე და readableა.


// √ Math.sqrt()

// კვადრატული ფესვი
Math.sqrt(16) // 4

//  |x| Math.abs()

// აბსოლუტური მნიშვნელობა
Math.abs(-10) // 10


// ხშირად გამოიყენება distance გამოთვლისას.


//  Math.random()
// აბრუნებს რიცხვს 0–დან 1-მდე

Math.random()

// ### შემთხვევითი მთელი რიცხვი 1-დან 10-მდე:
Math.floor(Math.random() * 10) + 1


// Best Practice: ყოველთვის გამოიყენე `Math.floor` random range-ისთვის.

//  დამრგვალება


Math.round(4.6)  // 5
Math.floor(4.9)  // 4
Math.ceil(4.1)   // 5



//  parseInt / parseFloat


parseInt("15px")   // 15
parseFloat("10.5") // 10.5
//  Best Practice:
parseInt("15px", 10)
// მეორე არგუმენტი (radix) ყოველთვის მიუთითე.


//  isNaN()

isNaN("hello") // true
isNaN(123)     // false

//  ამოწმებს რიცხვია თუ არა

//  პროფესიული რჩევა:
// გამოიყენე `Number.isNaN()`


// isFinite()
isFinite(100)        // true
isFinite(Infinity)   // false




// 2️ სტრინგზე მოქმედებები

// JavaScript-ში სტრინგი არის immutable (არ იცვლება).
let name = "Giorgi";


// ყოველი მეთოდი აბრუნებს ახალ სტრინგს.


//  3️ String Methods



//  search()


let text = "Hello World";
text.search("World") // 6

// აბრუნებს index-ს
// slice(start, end)

text.slice(0, 5) // "Hello"


//  შეიძლება negative index



//  substring(start, end)
text.substring(0, 5)

//  არ მუშაობს negative index-ით

//  Best Practice: გამოიყენე `slice()`


//  replace()
text.replace("World", "JavaScript");


// მხოლოდ პირველს ცვლის
// ყველასთვის:
text.replaceAll("o", "0");



// length


// text.length


//  toUpperCase / toLowerCase

text.toUpperCase()
text.toLowerCase()




// concat()

"Hello".concat(" ", "World")
//  Best Practice: გამოიყენე template literals
`${firstName} ${lastName}`
trim()
"  hello  ".trim()


//  trimStart()
//  trimEnd()


//  🔎 includes()
text.includes("World") // true


//  case-sensitive

// ? Senior-Level Practices

//  გამოიყენე `Number()` როცა მკაფიოდ კონვერტაცია გინდა
//  გამოიყენე template literals
//  random range სწორად ფორმულით
//  ყოველთვის გააკეთე input validation
//  გამოიყენე `slice()` substring-ის ნაცვლად
