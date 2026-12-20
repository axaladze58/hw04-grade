//grade.js - ქულები 0-იდან 100-მდე
const score = 100;
let grade;
//შეფასებების ჯაჭვი
if (score >= 91) {
    grade = "A";
    console.log("A");
} else if (score >= 81) {
    grade = "B";
    console.log("B");
} else if (score >= 71) {
    grade = "C";
    console.log("C");
} else if (score >= 61) {
    grade = "D";
    console.log("D");
} else if (score >= 51) {
    grade = "E";
    console.log("E");
} else {
    grade = "F";
    console.log("F");
}
//Ternary ოპერატორი (გამსვლელი ქულაა 51)
const status = score >= 51 ? "passed" : "not passed";
//switch შეფასების ასოზე მოკლე შეტობინების დასაბეჭდად
let message;
switch (grade) {
    case "A":
         message = "შესანიშნავი შედეგია!";
         break;
    case "B":
         message = "ძალიან კარგი შედეგია!";
         break;
    case "C":
         message = "კარგი შედეგია!";
         break;
    case "D":
         message = "დამაკმაყოფილებელი შედეგია!";
         break;
    case "E":
         message = "საკმარისია ჩასაბარებლად!";
         break;
    case "F":
         message = "სამჭუხაროდ, ვერ ჩააბარე!";
         break;
    default:
         message = "არასწორი შეფასება!";
}        
//შედეგების დაბეჭდვა ტერმინალში
console.log( "ქულა:" + score );
console.log( "შეფასება:" + grade );
console.log( "სტატუსი:" + status );
console.log( "შეტყოპინება:" + message );














