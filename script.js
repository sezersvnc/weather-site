//  API Anahtarı ve Temel Değişkenler
const apiKey = "06129087792f7edf2c5ce3f99fbd79ec".trim();

const searchBtn = document.querySelector("#searchBtn");
const cityInput = document.querySelector("#cityInput");

// Arayüzdeki elementler
const cityNameDisplay = document.querySelector('#cityName');
const dateTimeEl = document.querySelector('#dateTime'); // 
const tempValue = document.querySelector('#tempValue');
const weatherDesc = document.querySelector('#weatherDesc');// hava tanıtım
const humidity = document.querySelector('#humidity');// nem
const windSpeed = document.querySelector('#windSpeed');//rüzgar
const feelsLike = document.querySelector('#feelsLike');
const weatherIcon = document.querySelector('#weatherIcon');

const errorMessage = document.querySelector("#errorMessage");

if (searchBtn) {
    searchBtn.addEventListener('click', () => {
        const sehir = cityInput.value.trim();
        if (sehir !== "") {
            errorMessage.classList.add("gizli");
            havaDurumunuGetir(sehir);
        } else {
            errorMessage.classList.remove("gizli");
        }
    });
}

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});

//  API'den Veri Çekme
async function havaDurumunuGetir(sehir) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(sehir)}&appid=${apiKey}&units=metric&lang=tr`;/*apı çekiceğim yer ve link */ 

    try {
        const response = await fetch(url);

        if (!response.ok) {

            if (response.status === 401) {
            errorMessage.textContent = "API anahtarı geçersiz.";
            errorMessage.classList.remove("gizli");
            return;
        }

        if (response.status === 404) {
            errorMessage.textContent = "Şehir bulunamadı. Yazımı kontrol edin.";
            errorMessage.classList.remove("gizli");
            return;
        }

        errorMessage.textContent = "Bir hata oluştu.";
        errorMessage.classList.remove("gizli");
        return;
        }


        const data = await response.json();// gelen cevabı json vceri tipine çevirip data değişkenine tanımlıyorum

        const mainWeather = data.weather[0].main.toLowerCase();

// Önceki tüm hava durumu sınıflarını temizle
        document.body.classList.remove("clouds", "clear", "rain", "snow");

// Gelen duruma göre yeni sınıfı ekle
    if (mainWeather.includes("cloud")) {
        document.body.classList.add("clouds");
    }    else if (mainWeather.includes("clear")) {
        document.body.classList.add("clear");
    } else if (mainWeather.includes("rain") || mainWeather.includes("drizzle")) {
    document.body.classList.add("rain");
    } else if (mainWeather.includes("snow")) {
    document.body.classList.add("snow");
        }

        //  Şehir adı
        cityNameDisplay.textContent = `${data.name}, ${data.sys.country}`;

        //  Tarih (API timestamp kullanarak)
        if (dateTimeEl) {
            const utcTime = data.dt * 1000;
            const timezoneOffset = data.timezone * 1000;
            const localTime = new Date(utcTime + timezoneOffset);

            const options = {
                day: "numeric",
                month: "long",
                year: "numeric",
                weekday: "long"
            };

            const formattedDate = localTime.toLocaleDateString("tr-TR", options);
            dateTimeEl.textContent = formattedDate;
        }

        //  Diğer veriler
        if (tempValue) tempValue.textContent = Math.round(data.main.temp);
        if (weatherDesc) weatherDesc.textContent = data.weather[0].description;
        if (humidity) humidity.textContent = `%${data.main.humidity}`;
        if (windSpeed) windSpeed.textContent = `${data.wind.speed} m/s`;
        if (feelsLike) feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;

        //  İkon
        if (weatherIcon) {
            const iconCode = data.weather[0].icon;
            weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        }

    } catch (error) {
        console.error("Hata Detayı:", error);
        alert(error.message);
    }
}
