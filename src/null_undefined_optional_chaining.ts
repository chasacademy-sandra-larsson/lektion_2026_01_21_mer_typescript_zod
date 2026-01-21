

// Att hantera null och undefined I Typescript. Med strictNullChecks måste vi hantera det!

// Man kan göra kontroller om värden är null eller undefined med if/else (typeguards)

// Sen finns det två smidiga sätt att använde det. 
    // 1. Nullish coalescing (??). (hanterar även undefined)

    let userName: string | null;
    userName = null;

    const displayName = userName ?? "Guest";
    console.log(displayName);


    interface Item {
        name: string;
        price?: number | null; 
    }

    const items: Item[] = [
        {name: "Milk", price: 20 },
        {name: "Smör", price: 70 },
        {name: "Ost" },
    ]

    // Summara pricerna - om price är null eller undefiner, ge defaultvärde på 0
   const total = items.reduce((sum, item) => sum + (item.price ?? 0), 0)
   console.log("Total in basket", total)

    // 2. Optional chaining (?.)
    

interface User {
    name: string;
    adress?: {city:string;} | null 
}


const user1: User = {name: "Sandra", adress: {city: "Stockholm"}};
const user2: User = {name: "Fredrik", adress: null};
const user3: User = {name: "Erik" };

// Vi ska hämta city från de olika users

const city1 = user1.adress?.city; 
const city2 = user2.adress?.city;
const city3 = user3.adress?.city;

console.log("city1", city1);
console.log("city2", city2);
console.log("city3", city3);
