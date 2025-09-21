


const apikey='6b4642925c4f319241f816ce2182bbd6';
 function getWeather(){
   const city=document.getElementById('city').value;
   if(!city) return alert ('Pleas Enter Amy City Name')

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`)
    .then(response => response.json() )
 .then(data => {
  document.getElementById('result').innerHTML=data.cod !=200 ? 'city not found':`<h3>${data.name}</h3>  ${data.main.temp}℃  <br> ${data.main.humidity}% <br>${data.weather[0].main}`


  
    });
  }