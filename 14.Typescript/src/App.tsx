import './App.css'

/*function App() {
  //tip tanımlaması böyledir typescripte,string ifade dışında birşey tanımlayamazsın
  //let firstname:string="ismail";
  //let age:number=10;
  //let age:any=10;//tipinin ne olduğunu bilmiyorsan bu atanır
  //union types birden fazla değişkeni aynın anda tanımlamaya denir
  //union types tanımlama şekillleri
  //let number| boolean=10;   //let number| boolean|string=10;
  //Literal Types En çok kullanılan türdür. Bir değişkenin sadece
  //  sizin belirlediğiniz kelimeleri almasını sağlar.
  //let yon: "kuzey" | "guney" | "dogu" | "bati";
  //yon = "kuzey"; //  Tamam//yon = "yukari";  Hata: "yukari" tipi bu listeye dahil değil.

  //Array
  //Sadece string tipinde değer tanıyabilirsiniz
  //let names:string[]=["iso","sadık","salih"];
  //let numbers:Array<number>=[1,2,3]; bu şekildede tanımlanır
  //let isimlersayılar:(string|number)[]=[1,"iso"];

  //interface-type:kendi tipimizi oluşturmamızı sağlıyor

  //kendi tipimizi oluşturduk
  /*type User={
    name:string,
    age:number
  }
  //Burda tanımladığımız type object oluşturduk
   //?optionel types isterse kişiye bağlı ? işareti kullanılır
  const object1:User={
    name:"ismail",
    age?:21}
     dizi tanımlaması let array:User[]=[{ name:"ismail",age:12}];

     //!İnterfaceteki  fark arada eşittir olmaması
     interface User {
    name: string,
    age: number
  }*/

//!Function çok önemli
//*fonksiyon içindeki parametrelere tip verebiliyoruz
//function topla(a: number, b: number): number|string {
// return a + b;//return dönceğin değeride parantezden sonra belirtebilirsin
//}


//fonkta dizi örneği
/*function write(array: Array<string>): void {//geriye bir şey döndürmediği için void yazarız
  array.forEach((value: string) => console.log(value))
}

let array: Array<string> = ["iso", "fatih", "ali"];

write(array);*/

//!Generic tipte fonk tanımlama
//*Buna istediğini tipte veri girebilirsiniz
/*function yazdır<T>(array: T[]): void {
  console.log(array)
}*/
/*
//*Generic type tanımlama
interface Genereictype<T> {
 isim: string,
 age: number,
 salary: T[];
}
//*örneği burda stirng yerine numberda yazılabilir başka şeylerde yazılabilir yani ne yazarsan
//*salaryi ona göre tanımlarsın
const object: Genereictype<string> = {
 isim: "iso",
 age: 21,
 salary: ["10", "20"]
}

const object2: Genereictype<number> = {
 isim: "iso",
 age: 21,
 salary: [10, 20]
}

//*Fonksiyonda gösterme
function write<T>(array: Genereictype<T>[]): void {
 array.forEach((value:Genereictype<T>) => console.log(value))
}


//*ikisini aynı array içinde tanımmlama
let array: Genereictype<string | number>[] = [object, object2]
*/


//!extend(miras alma)
/*interface Ortak {
  id: string,
  oluşturmaTarihi: string,
  oluşturuankişi: string,
}


interface Müşteri extends Ortak {
  müşteriNo: string
}

interface Kurum extends Ortak {
  kurumNo: string
}

const kurum: Kurum = {
  id: "1",
  oluşturmaTarihi: "13mart",
  oluşturuankişi: "1",
  kurumNo: "1" }*/

//!Partial,Required,ReadOnly,pick,omit
//Partial:bu anahtar kelime hepsini tek tek opsiyonel type olarak yazmak yerine kullanılır
//Required:hepsinin doldurulmasını zorunlu tutar
//Pick:sadece bir tanesi varmı gibi haraket et
//Omit:o bir tanesi dışındakileri al demek
/*interface User {
  name: string,
  age: number
}

const user1: Partial<User> = {
  name: "adil",
  age: 29
}

const user2: Readonly<User> = {//değişince sadece okunabilir başka işlem yapılamaz
  name: "adil",
  age: 29
}

//user2.name="ali";
console.log(user2.name)


const user3: Pick<User, "name"> = {
  name: "adil",
  // age: 29 bunu tanımlasanda işlem yapılamaz pickten dolayı
}

const user34: Omit<User, "name"> = {
  //name: "adil", bunu tanımlasada alamaz omitten dolayı
  age: 29
}



return (
  <div>

  </div>
)
}*/

//export default App
