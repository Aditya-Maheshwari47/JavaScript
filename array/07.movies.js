const movies =[
    {title : 'a' , year : 2018 , rating : 4.5},
    {title : 'b' , year : 2018 , rating : 4.7},
    {title : 'c' , year : 2018 , rating : 3},
    {title : 'b' , year : 2017 , rating : 4.5},
]
//All movies with 2028 & rating > 4
//Sort them by rating
// descending order
// pick their title
const titles = movies
                    .filter((m)=> m.rating > 4 && m.year == 2018) 
                    .sort((a, b) => a.rating - b.rating)
                    .reverse()
                    .map(m => m.title)

console.log(movies);
console.log("-----------------------------------------------");
console.log(titles);

