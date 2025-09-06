// fetch(url)
//     .then(res => res.json())
//     .then(data => console.log(data))
//     .catch(err => console.error(err));


// const API_KEY = '';
// const BASE_URL = '';
//
//  async function getWeather(){
//     const city = document.getElementById('cityInput').value;
//     if(!city){
//         alert('please enter a city name');
//         return;
//     }
//     try{
//         //fetching data
//         const weatherResponse = fetch(BASE_URL);
//         const weatherDate = await weatherResponse.json();
//     }catch (error){
//         console.log(error);
//     }
// }

/*
working with the fetch Api
HTTP METHODS
1.GET
2.POST
3.DELETE
4.PUT
 */

/*
GET method is used to get date from a serve
 */

import {token} from "./config";

fetch('http://localhost:3000/',{
    method: 'GET'
})
.then(res => res.json())
.then(data => console.log(data))
.catch(err => console.log(err));


/*
POST method is used to send data
 */

const data = {
    name : 'wezzy ngulube',
    age : 25
}
fetch('http://localhost:3000/',{
    method:'POST',
    headers:{
        'Content-Type':'application/json'
    },
    body:JSON.stringify(data)
})
    .then(res =>res.json())
    .then(data => console.log(data))
    .catch(err => console.log(err));



/*
DELETE method it is used for deleting data
 */

fetch('http://localhost:3000/',{
    method:'DELETE'
}).then(res => {
    if (res.ok){
        console.log('delete successfully');
    }else {
        console.log('delete failed');
    }
}).then(data => console.log(data)).catch(err => console.error(err));

/*
PUT method is used to update exiting data
 */

fetch('http://localhost:3000/',{
    method:'PUT',
    headers:{
        'Content-Type':'application/json'
    },
    body :JSON.stringify({
        name:'james ngulube',
        age :40
    })
}).then(res => res.json()).then(data => console.log('update successfully')).catch(err => console.error(err));