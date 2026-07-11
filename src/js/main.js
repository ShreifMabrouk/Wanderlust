import { weekend } from "./weekendCountries.js";

// DOM //

let dashboardBtn = document.querySelector("[data-view='dashboard']");
let dashboardView = document.querySelector("#dashboard-view");

let holidaysBtn = document.querySelector("[data-view='holidays']");
let holidaysView = document.querySelector("#holidays-view");

let eventsBtn = document.querySelector("[data-view='events']");
let eventsView = document.querySelector("#events-view");

let weatherBtn = document.querySelector("[data-view='weather']");
let weatherView = document.querySelector("#weather-view");

let longWeekendsBtn = document.querySelector("[data-view='long-weekends']");
let longWeekendsView = document.querySelector("#long-weekends-view");

let currencyBtn = document.querySelector("[data-view='currency']");
let currencyView = document.querySelector("#currency-view");

let sunTimesBtn = document.querySelector("[data-view='sun-times']");
let sunTimesView = document.querySelector("#sun-times-view");

let myPlansBtn = document.querySelector("[data-view='my-plans']");
let myPlansView = document.querySelector("#my-plans-view");

let sections = Array.from(document.querySelectorAll(".view"));

let sidebarBtn = Array.from(document.querySelectorAll("[data-view]"));

let searchForm = document.querySelector(".search-form-row");

let globalCountry = document.querySelector("#global-country");

let globaCity = document.querySelector("#global-city");

// let globaCityOptions = document.querySelector("option");

let globalYear = document.querySelector("#global-year");

let country = document.querySelector(".dashboard-country-title h3");

let selectedDestination = document.querySelector("#selected-destination");

let dashboardCountryInfo = document.querySelector("#dashboard-country-info");

// console.log(selectedDestination);

let clearSelectionBtn = document.querySelector("#clear-selection-btn");

let globalSearchBtn = document.querySelector("#global-search-btn");

let dashboardCountryHeader = document.querySelector(
  ".dashboard-country-header",
);

let countryInfoPlaceholder = document.querySelector(
  ".country-info-placeholder",
);

// let placeholderIconError = document.querySelector(".placeholder-icon.error")

let currentDatetime = (document.querySelector("#current-datetime").innerHTML =
  new Date().toLocaleString("en-EN", {
    day: "numeric",
    month: "short",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
  }));

let plansContent = document.querySelector("#plans-content");

let emptyState = document.querySelector(".empty-state");

let heartBtn = document.querySelector(".holiday-action-btn i");

let swapCurrenciesBtn = document.querySelector("#swap-currencies-btn");

let convertBtn = document.querySelector("#convert-btn");

let plansCount = document.querySelector("#plans-count");

let statSaved = document.querySelector("#stat-saved");

let holidaysContent = document.querySelector("#holidays-content");
let eventsContent = document.querySelector("#events-content");
let weatherContent = document.querySelector("#weather-content");
let lwContent = document.querySelector("#lw-content");
let sunTimesContent = document.querySelector("#sun-times-content");

let filterAllCount = document.querySelector("#filter-all-count");
let filterHolidayCount = document.querySelector("#filter-holiday-count");
let filterEventCount = document.querySelector("#filter-event-count");
let filterLwCount = document.querySelector("#filter-lw-count");

let planFilterAll = document.querySelector("[data-filter='all']");
let planFilterHoliday = document.querySelector("[data-filter='holiday']");
let planFilterEvent = document.querySelector("[data-filter='event']");
let planFilterLongweekend = document.querySelector(
  "[data-filter='longweekend']",
);

// =============================================================================
// =============================================================================

// GET DATA //

let weekendDays;

let countryDetails = null;

let exchangeRates;

async function getCountries() {
  let res = await fetch("https://date.nager.at/api/v3/AvailableCountries");
  res = await res.json();

  //   let flags = await fetch("https://flagcdn.com");
  //   flags = await flags.json();

  displayAllCountries(res);

  // console.log(flags);
}
getCountries();
// countryName
async function getCountriesdetails(countryCode) {
  // console.log(country);

  weekendDays = weekend[countryCode] || [6, 0];
  // rc_live_9f61d6f2a36843a99700eca787508e86
  let res = await fetch(
    `https://api.restcountries.com/countries/v5?response_fields_omit=names.translations&limit=1&pretty=1&q=${countryCode}`,
    {
      headers: {
        Authorization: "Bearer rc_live_71bc6568aaec4e8ba4bb7361e4a1c645",
        Accept: "application/json",
      },
    },
  );

  res = await res.json();

  console.log(res);

  //   let flags = await fetch("https://flagcdn.com");
  //   flags = await flags.json();

  // console.log(res);

  countryDetails = res.data.objects;

  displayAllCountriesdetails(countryDetails);

  let lat = res.data.objects?.[0].coordinates?.lat;
  let lng = res.data.objects?.[0].coordinates?.lng;

  await getWeather(lat, lng);
  await getSunTimes(lat, lng);
}

async function getHolidays(countryCode, year) {
  let res = await fetch(
    `https://date.nager.at/api/v4/Holidays/${countryCode}/${year}`,
    {
      headers: {
        Accept: "application/json",
      },
    },
  );
  res = await res.json();

  displayAllHolidays(res);

  console.log(res);
}

async function getEvents(countryCode) {
  let res = await fetch(
    `https://app.ticketmaster.com/discovery/v2/events.json?apikey=VwECw2OiAzxVzIqnwmKJUG41FbeXJk1y&countryCode=${countryCode}&size=20`,
    {
      headers: {
        Accept: "application/json",
      },
    },
  );
  res = await res.json();

  console.log(res);

  displayAllEvents(res._embedded.events);
}

// getEvents(countryCode)

async function getLongWeekends(countryCode, year) {
  console.log("getWeather called");

  let res = await fetch(
    `https://date.nager.at/api/v3/LongWeekend/${year}/${countryCode}`,
    {
      headers: {
        Accept: "application/json",
      },
    },
  );
  res = await res.json();

  console.log(res);

  displayAllLongWeekends(res, AllHolidays);
}

async function getWeather(lat, lng) {
  console.log("getWeather");
  let res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,uv_index&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant&timezone=auto`,
    {
      headers: {
        Accept: "application/json",
      },
    },
  );
  res = await res.json();

  console.log(res);

  displayAllWeather(res);
}

async function getSunTimes(lat, lng) {
  let res = await fetch(
    `https://api.sunrise-sunset.org/json?lat=${lat}&lng=${lng}&date=${new Date().toISOString().split("T")[0]}&formatted=0`,
    {
      headers: {
        Accept: "application/json",
      },
    },
  );
  res = await res.json();

  console.log(res);

  displayAllSunTimes(res);
}

console.log(countryDetails);
console.log(countryDetails?.[0]?.currencies?.[0]?.code);

async function getConvertPair(from, to, amount) {
  let res = await fetch(
    `https://v6.exchangerate-api.com/v6/ac79e7bdda223e4e9215d36d/pair/${from}/${to}/${amount}`,
    {
      headers: {
        Accept: "application/json",
      },
    },
  );
  res = await res.json();

  console.log(res);

  displayAllConvertPair(res);
}
// getConvertPair();

async function getExchangeRates() {
  let res = await fetch(
    `https://v6.exchangerate-api.com/v6/ac79e7bdda223e4e9215d36d/latest/${countryDetails?.[0]?.currencies?.[0]?.code}`,
    {
      headers: {
        Accept: "application/json",
      },
    },
  );
  res = await res.json();

  console.log(res);

  exchangeRates = res.conversion_rates;

  displayAllConvertPair();

  // displayAllCurrencies(res);
}

// let countryCode = document.querySelector("#global-country").value
// let year = document.querySelector("#global-year").value
// getHolidays(countryCode, year);

// =============================================================================
// =============================================================================

// FUNCTION //

// ${getTime(AllCountriesdetails[0]?.timezones[0]).toLocaleTimeString("en-US", {hour:"2-digit", minute:"2-digit", second:"2-digit"})}

let plans = [];

let myPlanCards = [];

// console.log(myPlanCards);

let AllHolidays = [];

let AllEvents = [];

let AllLongWeekends = [];

function displayAllCountries(allCountries) {
  let cartona = `<option value="" selected disabled>Select Country</option>`;

  for (let i = 0; i < allCountries.length; i++) {
    // let code = allCountries[i].countryCode.toLowerCase();
    // console.log(allCountries.length);

    cartona += `               
          <option value="${allCountries[i]?.countryCode}">${allCountries[i]?.countryCode} - ${allCountries[i]?.name}</option>
        `;
  }

  document.querySelector("#global-country").innerHTML = cartona;
}

selectedDestination.classList.remove("selected-destination");

function displayAllCountriesdetails(AllCountriesdetails) {
  // console.log(AllCountriesdetails);
  let cartona = "";
  let cartonaTanya = "";

  for (let i = 0; i < AllCountriesdetails.length; i++) {
    cartonaTanya += `                
                  <div class="selected-flag">
                    <img id="selected-country-flag" src="${AllCountriesdetails[0]?.flag?.url_svg}" alt="${AllCountriesdetails[0]?.names?.common}">
                  </div>
                  <div class="selected-info">
                    <span class="selected-country-name" id="selected-country-name">${AllCountriesdetails[0]?.names?.common}</span>
                    <span class="selected-city-name" id="selected-city-name">• ${AllCountriesdetails[0]?.capitals[0]?.name}</span>
                  </div>
                  <button class="clear-selection-btn" id="clear-selection-btn">
                    <i class="fa-solid fa-xmark"></i>
                  </button>
          `;

    if (AllCountriesdetails[0]?.names?.common) {
      globaCity.innerHTML = `
                      <option value="" selected disabled>Select City</option>`;
    }
    if (AllCountriesdetails[0]?.names?.common == "Egypt") {
      globaCity.innerHTML = `
                      <option value="Cairo" selected>Cairo</option>
                      <option value="Alexandria">Alexandria</option>`;
    } else {
      globaCity.innerHTML = `
        <option value="" selected disabled>Select City</option>
        <option value="" disabled>No city data available</option>
        `;
    }
  }

  for (let i = 0; i < AllCountriesdetails.length; i++) {
    // let code = allCountries[i].countryCode.toLowerCase();

    cartona += `               
              <div class="dashboard-country-header">
                  <img src="${AllCountriesdetails[0]?.flag?.url_svg}" alt="${AllCountriesdetails[0]?.names?.common}" class="dashboard-country-flag">
                  <div class="dashboard-country-title">
                    <h3>${AllCountriesdetails[0]?.names?.official}</h3>
                    <p class="official-name">${AllCountriesdetails[0]?.names?.common}</p>
                    <span class="region"><i class="fa-solid fa-location-dot"></i> ${AllCountriesdetails[0]?.region} • ${AllCountriesdetails[0]?.subregion}</span>
                  </div>
                </div>
                
                <div class="dashboard-local-time">
                  <div class="local-time-display">
                    <i class="fa-solid fa-clock"></i>
                    <span class="local-time-value" id="country-local-time">08:30:45 AM</span>
                    <span class="local-time-zone">${AllCountriesdetails[0]?.timezones?.[0]}</span>
                  </div>
                </div>
                
                <div class="dashboard-country-grid">
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-building-columns"></i>
                    <span class="label">Capital</span>
                    <span class="value">${AllCountriesdetails[0]?.capitals[0]?.name}</span>
                  </div>
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-users"></i>
                    <span class="label">Population</span>
                    <span class="value">${(AllCountriesdetails[0]?.population).toLocaleString()}</span>
                  </div>
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-ruler-combined"></i>
                    <span class="label">Area</span>
                    <span class="value">${(AllCountriesdetails[0]?.area?.kilometers).toLocaleString()} km²</span>
                  </div>
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-globe"></i>
                    <span class="label">Continent</span>
                    <span class="value">${AllCountriesdetails[0]?.region}</span>
                  </div>
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-phone"></i>
                    <span class="label">Calling Code</span>
                    <span class="value">+${AllCountriesdetails[0]?.calling_codes[0]}</span>
                  </div>
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-car"></i>
                    <span class="label">Driving Side</span>
                    <span class="value">${AllCountriesdetails[0]?.cars?.driving_side}</span>
                  </div>
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-calendar-week"></i>
                    <span class="label">Week Starts</span>
                    <span class="value">${AllCountriesdetails[0]?.date?.start_of_week}</span>
                  </div>
                </div>
                
                <div class="dashboard-country-extras">
                  <div class="dashboard-country-extra">
                    <h4><i class="fa-solid fa-coins"></i> Currency</h4>
                    <div class="extra-tags">
                      <span class="extra-tag">${AllCountriesdetails[0]?.currencies[0]?.name} (${AllCountriesdetails[0]?.currencies[0]?.code} ${AllCountriesdetails[0]?.currencies[0]?.symbol})</span>
                    </div>
                  </div>
                  <div class="dashboard-country-extra">
                    <h4><i class="fa-solid fa-language"></i> Languages</h4>
                    <div class="extra-tags">
                      <span class="extra-tag">${AllCountriesdetails[0]?.languages[0]?.name}</span>
                    </div>
                  </div>
                  <div class="dashboard-country-extra">
                    <h4><i class="fa-solid fa-map-location-dot"></i> Neighbors</h4>
                    <div class="extra-tags">
                      ${AllCountriesdetails[0]?.borders.map((border) => `<span class="extra-tag border-tag">${border}</span>`).join("")}
                    </div>
                  </div>
                </div>
                
                <div class="dashboard-country-actions">
                  <a href="${AllCountriesdetails[0]?.links?.google_maps}" target="_blank" class="btn-map-link">
                    <i class="fa-solid fa-map"></i> View on Google Maps
                  </a>
                </div>
          `;
  }

  document.querySelector(".dashboard-country-header").innerHTML = cartona;
  document.querySelector("#selected-destination").innerHTML = cartonaTanya;
  document
    .querySelector("#selected-destination")
    .classList.add("selected-destination");
}

function displayAllHolidays(data) {
  AllHolidays = data;

  let cartona = "";

  for (let i = 0; i < data.length; i++) {
    let isSaved = myPlanCards.some((ele) => {
      return ele?.date === data[i].date;
    });

    cartona += `  
      <div class="holiday-card">
                <div class="holiday-card-header">
                  <div class="holiday-date-box"><span class="day">${new Date(data[i]?.date).getDate()}</span><span class="month">${new Date(data[i]?.date).toLocaleDateString("en-EN", { month: "short" })}</span></div>
                  <button class="holiday-action-btn ${isSaved ? "saved" : ""}"><i class="${isSaved ? "fa-solid" : "fa-regular"} fa-heart"></i></button>
                </div>
                <h3>${data[i]?.name}</h3>
                <p class="holiday-name">${data[i]?.name}</p>
                <div class="holiday-card-footer">
                  <span class="holiday-day-badge"><i class="fa-regular fa-calendar"></i> ${new Date(data[i]?.date).toLocaleDateString("en-EN", { weekday: "long" })}</span>
                  <span class="holiday-type-badge">${data[i]?.holidayTypes}</span>
                </div>
              </div>             
        `;
  }

  console.log(AllHolidays);

  myPlanCards = JSON.parse(localStorage.getItem("myPlanCards")) || [];

  function displaymyPlanCards() {
    let cartonaTanya = "";
    myPlanCards.forEach((myPlanCards) => {
      cartonaTanya += `
          <div class="plan-card">
              <span class="plan-card-type holiday">Holiday</span>
              <div class="plan-card-content">
                <h4>${myPlanCards?.name}</h4>
                <div class="plan-card-details">
                  <div class="">
                    <i class="fa-regular fa-calendar"></i>"${new Date(myPlanCards?.date)}"
                  </div>
                  <div class="">
                    <i class="fa-solid fa-circle-info"></i>"${myPlanCards?.name}"
                  </div>
                </div>
                <div class="plan-card-actions">
                  <button class="btn-plan-remove">
                    <i class="fa-solid fa-trash"></i>
                    "Remove"
                  </button>
                </div>
              </div>
            </div>
      `;
    });
    document.querySelector("#plans-content").innerHTML = cartonaTanya;
  }

  document.querySelector("#holidays-content").innerHTML = cartona;

  let holidayActionBtn = Array.from(
    document.querySelectorAll(".holiday-card button"),
  );

  let holidayCard = Array.from(document.querySelectorAll(".holiday-card"));

  holidayActionBtn.forEach((btn, i) => {
    btn.addEventListener("click", function (e) {
      emptyState.style.display = "none";
      // document.querySelector("#plans-content").innerHTML = ""
      btn.classList.add("saved");
      btn.innerHTML = `<i class="fa-solid fa-heart"></i>`;

      let isSaved = myPlanCards.some((ele) => {
        return ele?.date === AllHolidays[i].date;
      });

      if (!isSaved) {
        // myPlanCards.push(AllHolidays[i]);
        myPlanCards.push({
          type: "Holiday",
          name: AllHolidays[i]?.name,
          date: AllHolidays[i]?.date,
        });
      }

      // console.log(myPlanCards);
      displayAllPlans(myPlanCards);

      localStorage.setItem("myPlanCards", JSON.stringify(myPlanCards));
    });
  });

  // let holidayActionBtn = Array.from(
  //   document.querySelectorAll(".holiday-card button"),
  // );

  // let holidayCard = Array.from(document.querySelectorAll(".holiday-card"));

  // console.log(holidayActionBtn);
  // console.log(holidayCard);

  // holidayActionBtn.forEach((btn, i) => {
  //   btn.addEventListener("click", function (e) {
  //     emptyState.style.display = "none";
  //     btn.classList.add("saved");
  //     btn.innerHTML = `<i class="fa-solid fa-heart"></i>`;

  //     myPlanCards.push(AllHolidays[i]);

  //     console.log(myPlanCards);
  //     displaymyPlanCards();

  //     // document.querySelector("#plans-content").innerHTML += `
  //     // <div class="plan-card">
  //     //         <span class="plan-card-type holiday">Holiday</span>
  //     //         <div class="plan-card-content">
  //     //           <h4>${myPlanCards?.name}</h4>
  //     //           <div class="plan-card-details">
  //     //             <div class="">
  //     //               <i class="fa-regular fa-calendar"></i>${new Date(myPlanCards?.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
  //     //             </div>
  //     //             <div class="">
  //     //               <i class="fa-solid fa-circle-info"></i>${myPlanCards?.name}
  //     //             </div>
  //     //           </div>
  //     //           <div class="plan-card-actions">
  //     //             <button class="btn-plan-remove">
  //     //               <i class="fa-solid fa-trash"></i>
  //     //               "Remove"
  //     //             </button>
  //     //           </div>
  //     //         </div>
  //     //       </div>

  //     // `;

  //     // let currentHolidayCard = this.closest(".holiday-card");
  //     // let newCard = currentHolidayCard.cloneNode(true);
  //     // document.querySelector("#plans-content").appendChild(newCard);

  //     // displaymyPlanCards();

  //     localStorage.setItem("myPlanCards", JSON.stringify(myPlanCards));
  //   });
  // });
}

function displayAllEvents(AllEvents) {
  // console.log(AllEvents);

  let cartona = "";

  for (let i = 0; i < AllEvents.length; i++) {
    cartona += `  
              <div class="event-card">
                <div class="event-card-image">
                  <img src="${AllEvents[i]?.images?.[0]?.url}" alt="${AllEvents[i]?.classifications?.[0]?.segment?.name}">
                  <span class="event-card-category">${AllEvents[i]?.classifications?.[0]?.segment?.name}</span>
                  <button class="event-card-save"><i class="fa-regular fa-heart"></i></button>
                </div>
                <div class="event-card-body">
                  <h3>${AllEvents[i]?.name}</h3>
                  <div class="event-card-info">
                    <div><i class="fa-regular fa-calendar"></i>${new Date(AllEvents[i]?.dates?.start?.localDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} at ${AllEvents[i]?.dates?.start?.localTime?.slice(0, 5)}</div>
                    <div><i class="fa-solid fa-location-dot"></i>${AllEvents[i]?._embedded.venues?.[0]?.name}, ${AllEvents[i]?._embedded?.venues?.[0]?.city?.name}</div>
                  </div>
                  <div class="event-card-footer">
                    <button class="btn-event"><i class="fa-regular fa-heart"></i> Save</button>
                    <a href="${AllEvents[i]?.url}" class="btn-buy-ticket"><i class="fa-solid fa-ticket"></i> Buy Tickets</a>
                  </div>
                </div>
              </div> 
        `;
  }
  document.querySelector("#events-content").innerHTML = cartona;

  let eventCardSave = Array.from(document.querySelectorAll(".event-card-save"));

  let btnEvent = Array.from(document.querySelectorAll(".btn-event"));

  let eventCard = Array.from(document.querySelectorAll(".event-card"));

  eventCardSave.forEach((btn, i) => {
    btn.addEventListener("click", function (e) {
      emptyState.style.display = "none";

      btn.classList.add("saved");
      btn.innerHTML = `<i class="fa-solid fa-heart"></i>`;

      let isSaved = myPlanCards.some((ele) => {
        return ele?.name === AllEvents[i].name;
      });

      if (!isSaved) {
        // myPlanCards.push(AllEvents[i]);
        myPlanCards.push({
          type: "Event",
          name: AllEvents[i]?.name,
          dates: {
            start: {
              localDate: AllEvents[i]?.dates?.start?.localDate,
            },
          },
        });
      }

      displayAllPlans(myPlanCards);

      localStorage.setItem("myPlanCards", JSON.stringify(myPlanCards));
    });
  });

  btnEvent.forEach((btn, i) => {
    btn.addEventListener("click", function (e) {
      emptyState.style.display = "none";

      btn.classList.add("saved");
      btn.innerHTML = `<i class="fa-solid fa-heart"></i> Save`;

      let isSaved = myPlanCards.some((ele) => {
        return ele?.name === AllEvents[i].name;
      });

      if (!isSaved) {
        // myPlanCards.push(AllEvents[i]);
        myPlanCards.push({
          type: "Event",
          ...AllEvents[i],
        });
      }

      displayAllPlans(myPlanCards);

      localStorage.setItem("myPlanCards", JSON.stringify(myPlanCards));
    });
  });
}

function displayAllLongWeekends(AllLongWeekends, AllHolidays) {
  let days = new Date();

  let dayoff = days.getDay();

  let cartona = "";

  // ${(weekendDays.includes(new Date(ele).getDay()) || isHoliday) && !AllLongWeekends[i]?.bridgeDays.includes(ele.toISOString().split("T")[0]) ? "weekend" : ""}

  for (let i = 0; i < AllLongWeekends.length; i++) {
    function dayCountGenerate(start, end) {
      let day = [];
      let currentDate = new Date(start);
      let lastDate = new Date(end);

      while (currentDate <= lastDate) {
        day.push(new Date(currentDate));
        currentDate.setDate(currentDate.getDate() + 1);
      }

      return day;
    }

    let daysArray = dayCountGenerate(
      AllLongWeekends[i]?.startDate,
      AllLongWeekends[i]?.endDate,
    );

    cartona += `<div class="lw-card">
                <div class="lw-card-header">
                  <span class="lw-badge"><i class="fa-solid fa-calendar-days"></i> ${AllLongWeekends[i]?.dayCount} Days</span>
                  <button class="holiday-action-btn"><i class="fa-regular fa-heart"></i></button>
                </div>
                <h3>Long Weekend #${[i + 1]}</h3>
                <div class="lw-dates"><i class="fa-regular fa-calendar"></i> ${new Date(AllLongWeekends[i]?.startDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })} - ${new Date(AllLongWeekends[i]?.endDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</div>
                <div class="lw-info-box ${AllLongWeekends[i]?.needBridgeDay == true ? "warning" : AllLongWeekends[i]?.needBridgeDay == false ? "success" : ""} "><i class="fa-solid ${AllLongWeekends[i]?.needBridgeDay == true ? "fa-circle-exclamation" : AllLongWeekends[i]?.needBridgeDay == false ? "fa-check-circle" : ""}"></i> ${AllLongWeekends[i]?.needBridgeDay == true ? "Requires taking a bridge day off" : AllLongWeekends[i]?.needBridgeDay == false ? "No extra days off needed!" : ""}</div>
                <div class="lw-days-visual">

                ${daysArray
                  .map((ele) => {
                    let currentDate = ele.toISOString().split("T")[0];

                    let isHoliday = AllHolidays.some((officialHoliday) => {
                      return officialHoliday.date === currentDate;
                    });

                    let isWeekend = weekendDays.includes(ele.getDay());

                    let isBridgeDay =
                      AllLongWeekends[i]?.bridgeDays?.includes(currentDate);

                    return `
                  <div class="lw-day ${
                    (isHoliday || isWeekend) && !isBridgeDay ? "weekend" : ""
                  }">
                    <span class="name">
                      ${new Date(ele).toLocaleDateString("en-US", {
                        weekday: "short",
                      })}
                    </span>

                    <span class="num">
                      ${new Date(ele).toLocaleDateString("en-US", {
                        day: "numeric",
                      })}
                    </span>
                  </div>
                `;
                  })
                  .join("")}

              
                
                </div>
              </div>`;
  }

  document.querySelector("#lw-content").innerHTML = cartona;

  let holidayActionBtn = Array.from(
    document.querySelectorAll(".lw-card-header .holiday-action-btn"),
  );

  let lwCard = Array.from(document.querySelectorAll(".lw-card"));

  holidayActionBtn.forEach((btn, i) => {
    btn.addEventListener("click", function (e) {
      emptyState.style.display = "none";

      btn.classList.add("saved");
      btn.innerHTML = `<i class="fa-solid fa-heart"></i>`;

      let isSaved = myPlanCards.some((ele) => {
        return ele?.startDate === AllLongWeekends[i].startDate;
      });

      if (!isSaved) {
        // myPlanCards.push(AllLongWeekends[i]);
        myPlanCards.push({
          type: "LongWeekend",
          startDate: AllLongWeekends[i]?.startDate,
          endDate: AllLongWeekends[i]?.endDate,
          dayCount: AllLongWeekends[i]?.dayCount,
          needBridgeDay: AllLongWeekends[i]?.needBridgeDay ?? false,
        });
      }

      displayAllPlans(myPlanCards);

      localStorage.setItem("myPlanCards", JSON.stringify(myPlanCards));
    });
  });
}

function displayAllWeather(allWeather) {
  // console.log(allWeather);
  // console.log("Weather:", allWeather);
  // console.log("Country:", countryDetails);

  // console.log(countryDetails[0]);

  let cartona = `
  <div class="view-header-card gradient-blue">
              <div class="view-header-icon"><i class="fa-solid fa-cloud-sun"></i></div>
              <div class="view-header-content">
                <h2>Weather Forecast</h2>
                <p>Check 7-day weather forecasts for</p>
              </div>
              <div class="view-header-selection">
                <div class="current-selection-badge">
                  <img src="" class="selection-flag">
                  <span>Egypt</span>
                  <span class="selection-city"></span>
                </div>
              </div>
            </div>

  `;

  let cartonaTanya = `               
              
              <div class="weather-hero-card weather-sunny">
                <div class="weather-location">
                  <i class="fa-solid fa-location-dot"></i>
                  <span>${countryDetails?.[0]?.capitals?.[0]?.name}</span>
                  <span class="weather-time">${new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</span>
                </div>
                <div class="weather-hero-main">
                  <div class="weather-hero-left">
                    <div class="weather-hero-icon"><i class="fa-solid fa-sun"></i></div>
                    <div class="weather-hero-temp">
                      <span class="temp-value">${allWeather?.current?.temperature_2m}</span>
                      <span class="temp-unit">${allWeather?.current_units?.temperature_2m}</span>
                    </div>
                  </div>
                  <div class="weather-hero-right">
                    <div class="weather-condition">${allWeather?.current?.weather_code}</div>
                    <div class="weather-feels">Feels like ${allWeather?.current?.apparent_temperature}${allWeather?.current_units?.apparent_temperature}</div>
                    <div class="weather-high-low">
                      <span class="high"><i class="fa-solid fa-arrow-up"></i> ${allWeather?.daily?.apparent_temperature_max[0]}</span>
                      <span class="low"><i class="fa-solid fa-arrow-down"></i> ${allWeather?.daily?.apparent_temperature_min[0]}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              
              <div class="weather-details-grid">
                <div class="weather-detail-card">
                  <div class="detail-icon humidity"><i class="fa-solid fa-droplet"></i></div>
                  <div class="detail-info">
                    <span class="detail-label">Humidity</span>
                    <span class="detail-value">${allWeather?.current?.relative_humidity_2m}${allWeather?.current_units?.relative_humidity_2m}</span>
                  </div>
                </div>
                <div class="weather-detail-card">
                  <div class="detail-icon wind"><i class="fa-solid fa-wind"></i></div>
                  <div class="detail-info">
                    <span class="detail-label">Wind</span>
                    <span class="detail-value">${allWeather?.current?.wind_direction_10m} ${allWeather?.current_units?.wind_direction_10m}</span>
                  </div>
                </div>
                <div class="weather-detail-card">
                  <div class="detail-icon uv"><i class="fa-solid fa-sun"></i></div>
                  <div class="detail-info">
                    <span class="detail-label">UV Index</span>
                    <span class="detail-value">${allWeather?.current?.uv_index} ${allWeather?.current_units?.uv_index}</span>
                  </div>
                </div>
                <div class="weather-detail-card">
                  <div class="detail-icon precip"><i class="fa-solid fa-cloud-rain"></i></div>
                  <div class="detail-info">
                    <span class="detail-label">Precipitation</span>
                    <span class="detail-value">${allWeather?.daily?.precipitation_probability_max[0]}${allWeather?.daily_units?.precipitation_probability_max}</span>
                  </div>
                </div>
              </div>
              
              <!-- Hourly Forecast -->
              <div class="weather-section">
                <h3 class="weather-section-title"><i class="fa-solid fa-clock"></i> Hourly Forecast</h3>
                <div class="hourly-scroll">
                ${allWeather?.hourly?.time
                  .slice(0, 8)
                  .map(
                    (
                      time,
                      i,
                    ) => `<div class="hourly-item ${i === 0 ? "now" : ""}">
                    <span class="hourly-time">${new Date(time).toLocaleTimeString("en-US", { hour: "numeric" })[i]} PM</span>
                    <div class="hourly-icon"><i class="fa-solid fa-cloud"></i></div>
                    <span class="hourly-temp">${Math.round(allWeather?.hourly?.temperature_2m[i])}</span>
                  </div>`,
                  )
                  .join("")}
                  
                </div>
              </div>
              
              <!-- 7-Day Forecast -->
              <div class="weather-section">
                <h3 class="weather-section-title"><i class="fa-solid fa-calendar-week"></i> 7-Day Forecast</h3>
                <div class="forecast-list">

      ${allWeather.daily.time
        .map(
          (day, i) => `
    <div class="forecast-day ${i === 0 ? "today" : ""}">
      <div class="forecast-day-name">
        <span class="day-label">
          ${
            i === 0
              ? "Today"
              : new Date(day).toLocaleDateString("en-US", {
                  weekday: "short",
                })
          }
        </span>

        <span class="day-date">
          ${new Date(day).toLocaleDateString("en-US", {
            day: "2-digit",
            month: "short",
          })}
        </span>
      </div>

      <div class="forecast-icon">
        <i class="fa-solid fa-sun"></i>
      </div>

      <div class="forecast-temps">
        <span class="temp-max">
          ${Math.round(allWeather.daily.apparent_temperature_max[i])}°
        </span>

        <span class="temp-min">
          ${Math.round(allWeather.daily.apparent_temperature_min[i])}°
        </span>
      </div>

      <div class="forecast-precip">${allWeather.daily.precipitation_probability_max[i] > 0 ? `<i class="fa-solid fa-droplet"></i><span>${allWeather.daily.precipitation_probability_max[i]}%</span>` : ""}</div></div>`,
        )
        .join("")}</div>

                    
                  </div>
                </div>
              </div>
        `;

  document.querySelector("#weather-view").innerHTML = cartona;
  document.querySelector("#weather-content").innerHTML = cartonaTanya;
}

function displayAllSunTimes(allSunTimes) {
  // let cartona = `<div class="view-header-card gradient-sunset">
  //           <div class="view-header-icon"><i class="fa-solid fa-sun"></i></div>
  //           <div class="view-header-content">
  //             <h2>Sunrise & Sunset Times</h2>
  //             <p>Plan your activities around golden hour - perfect for photographers</p>
  //           </div>`

  let cartona = `

                <div class="current-selection-badge">
                  <img src="${countryDetails[0]?.flag?.url_svg}" alt="${countryDetails[0]?.names?.common}" class="selection-flag">
                  <span>Egypt</span>
                  <span class="selection-city">• Cairo</span>
                </div>

            `;

  let cartonaTanya = `
            
              <div class="sun-main-card">
                <div class="sun-main-header">
                  <div class="sun-location">
                    <h2><i class="fa-solid fa-location-dot"></i> ${countryDetails[0]?.capitals[0]?.name}</h2>
                    <p>Sun times for your selected location</p>
                  </div>
                  <div class="sun-date-display">
                    <div class="date">${new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</div>
                    <div class="day">${new Date().toLocaleDateString("en-US", { weekday: "long" })}</div>
                  </div>
                </div>
                
                <div class="sun-times-grid">
                  <div class="sun-time-card dawn">
                    <div class="icon"><i class="fa-solid fa-moon"></i></div>
                    <div class="label">Dawn</div>
                    <div class="time">${new Date(allSunTimes?.results?.civil_twilight_begin).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true })}</div>
                    <div class="sub-label">Civil Twilight</div>
                  </div>
                  <div class="sun-time-card sunrise">
                    <div class="icon"><i class="fa-solid fa-sun"></i></div>
                    <div class="label">Sunrise</div>
                    <div class="time">${new Date(allSunTimes?.results?.sunrise).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true })}</div>
                    <div class="sub-label">Golden Hour Start</div>
                  </div>
                  <div class="sun-time-card noon">
                    <div class="icon"><i class="fa-solid fa-sun"></i></div>
                    <div class="label">Solar Noon</div>
                    <div class="time">${new Date(allSunTimes?.results?.solar_noon).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true })}</div>
                    <div class="sub-label">Sun at Highest</div>
                  </div>
                  <div class="sun-time-card sunset">
                    <div class="icon"><i class="fa-solid fa-sun"></i></div>
                    <div class="label">Sunset</div>
                    <div class="time">${new Date(allSunTimes?.results?.sunset).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true })}</div>
                    <div class="sub-label">Golden Hour End</div>
                  </div>
                  <div class="sun-time-card dusk">
                    <div class="icon"><i class="fa-solid fa-moon"></i></div>
                    <div class="label">Dusk</div>
                    <div class="time">${new Date(allSunTimes?.results?.civil_twilight_end).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true })}</div>
                    <div class="sub-label">Civil Twilight</div>
                  </div>
                  <div class="sun-time-card daylight">
                    <div class="icon"><i class="fa-solid fa-hourglass-half"></i></div>
                    <div class="label">Day Length</div>
                    <div class="time">${Math.floor(allSunTimes?.results?.day_length / 3600)}h ${Math.floor((allSunTimes?.results?.day_length % 3600) / 60)}m</div>
                    <div class="sub-label">Total Daylight</div>
                  </div>
                </div>
              </div>
              
              <div class="day-length-card">
                <h3><i class="fa-solid fa-chart-pie"></i> Daylight Distribution</h3>
                <div class="day-progress">
                  <div class="day-progress-bar">
                    <div class="day-progress-fill" style="width: 44.6%"></div>
                  </div>
                </div>
                <div class="day-length-stats">
                  <div class="day-stat">
                    <div class="value">${Math.floor(allSunTimes?.results?.day_length / 3600)}h ${Math.floor((allSunTimes?.results?.day_length % 3600) / 60)}m</div>
                    <div class="label">Daylight</div>
                  </div>
                  <div class="day-stat">
                    <div class="value">${Math.floor((allSunTimes?.results?.day_length / 86400) * 100)}%</div>
                    <div class="label">of 24 Hours</div>
                  </div>
                  <div class="day-stat">
                    <div class="value">${Math.floor((86400 - allSunTimes?.results?.day_length) / 3600)}h ${Math.floor(((86400 - allSunTimes?.results?.day_length) % 3600) / 60)}m</div>
                    <div class="label">Darkness</div>
                  </div>
                </div>
              </div>



            
        `;

  document.querySelector(".view-header-selection").innerHTML = cartona;
  document.querySelector("#sun-times-content").innerHTML = cartonaTanya;
}

myPlanCards = JSON.parse(localStorage.getItem("myPlanCards")) || [];

displayAllPlans(myPlanCards);

function displayAllPlans(plans) {
  // console.log(myPlanCards);

  let cartona = "";
  plans.forEach((plan) => {
    switch (plan.type) {
      case "Holiday":
        if (!plan?.date) return;
        cartona += `
            <div class="plan-card">
                <span class="plan-card-type holiday">Holiday</span>
                <div class="plan-card-content">
                  <h4>${plan?.name}</h4>
                  <div class="plan-card-details">
                    <div class="">
                      <i class="fa-regular fa-calendar"></i>"${new Date(plan?.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}"
                    </div>
                    <div class="">
                      <i class="fa-solid fa-circle-info"></i>"${plan?.name}"
                    </div>
                  </div>
                  <div class="plan-card-actions">
                    <button class="btn-plan-remove">
                      <i class="fa-solid fa-trash"></i>
                      "Remove"
                    </button>
                  </div>
                </div>
              </div>
        `;
        break;

      case "Event":
        if (!plan?.dates?.start?.localDate) return;
        cartona += `
            <div class="plan-card">
                <span class="plan-card-type holiday">Event</span>
                <div class="plan-card-content">
                  <h4>${plan?.name}</h4>
                  <div class="plan-card-details">
                    <div class="">
                      <i class="fa-regular fa-calendar"></i>"${new Date(plan?.dates?.start?.localDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}"
                    </div>
                    <div class="">
                      <i class="fa-solid fa-circle-info"></i>"${plan?.name}"
                    </div>
                  </div>
                  <div class="plan-card-actions">
                    <button class="btn-plan-remove">
                      <i class="fa-solid fa-trash"></i>
                      "Remove"
                    </button>
                  </div>
                </div>
              </div>
        `;
        break;

      case "LongWeekend":
        if (!plan?.startDate || !plan?.endDate) return;
        cartona += `
            <div class="plan-card">
                <span class="plan-card-type holiday">Long Weekend</span>
                <div class="plan-card-content">
                  <h4>${plan?.dayCount} Long Weekend</h4>
                  <div class="plan-card-details">
                    <div class="">
                      <i class="fa-regular fa-calendar"></i>"${new Date(plan?.startDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} - ${new Date(plan?.endDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}"  
                    </div>
                    <div class="">
                      <i class="fa-solid fa-circle-info"></i>"${plan?.needBridgeDay == true ? "Requires taking a bridge day off" : plan?.needBridgeDay == false ? "No extra days off needed!" : ""}"
                    </div>
                  </div>
                  <div class="plan-card-actions">
                    <button class="btn-plan-remove">
                      <i class="fa-solid fa-trash"></i>
                      "Remove"
                    </button>
                  </div>
                </div>
              </div>
        `;
        break;
    }
  });

  document.querySelector("#plans-content").innerHTML = cartona;
  removecard();
  updateNotification();
}

document.querySelector("#currency-from").style.display = "none";
document.querySelector("#currency-to").style.display = "none";

function displayAllConvertPair() {
  // console.log(countryDetails?.[0]);

  let currencyCode = countryDetails?.[0]?.currencies?.[0]?.code;
  let countryCode = countryDetails?.[0]?.codes?.alpha_2;
  let currencyName = countryDetails?.[0]?.currencies?.[0]?.name;

  let cartona = `<option value="${currencyCode}" selected>${currencyCode} - ${currencyName}</option>
  `;

  let cartonaTanya = `<option value="${currencyCode}" selected>${currencyCode} - ${currencyName}</option>`;

  for (const code in exchangeRates) {
    if (code === currencyCode) continue;
    cartona += `
  <option value="${code}">${code}</option>
  `;
    cartonaTanya += `
  <option value="${code}">${code}</option>
  `;
    // console.log(code);
  }

  document.querySelector("#currency-from").innerHTML = cartona;
  document.querySelector("#currency-to").innerHTML = cartonaTanya;
}

function removecard() {
  let removeBtn = document.querySelectorAll(".plan-card button");

  // console.log(removeBtn);

  let planCard = Array.from(document.querySelectorAll(".plan-card"));

  // console.log(planCard);
  removeBtn.forEach((btn, i) => {
    btn.addEventListener("click", function (e) {
      // emptyState.style.display = "none";
      // document.querySelector("#plans-content").innerHTML = ""
      Swal.fire({
        title: "Remove Plan?",
        text: "Are you sure you want to remove this plan?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, remove it!",
      }).then((result) => {
        if (result.isConfirmed) {
          myPlanCards = myPlanCards.filter((ele, index) => index !== i);
          localStorage.setItem("myPlanCards", JSON.stringify(myPlanCards));
          displayAllPlans(myPlanCards);

          Swal.fire({
            title: "Removed!",
            text: "The plan has been removed.",
            icon: "success",
            showConfirmButton: false,
            timer: 1500,
          });

          //   document.querySelector("#plans-content").innerHTML = `
          // <div class="empty-state">
          //         <div class="empty-icon"><i class="fa-solid fa-heart-crack"></i></div>
          //         <h3>No Saved Plans Yet</h3>
          //         <p>Start exploring and save holidays, events, or long weekends you like!</p>
          //         <button class="btn-primary" id="start-exploring-btn">
          //           <i class="fa-solid fa-compass"></i> Start Exploring
          //         </button>`;
        }
      });

      updateNotification();

      // planCard.style.display = "none"
    });
  });
}
removecard();

function clearPlans() {
  let clearBtn = document.querySelector("#clear-all-plans-btn");

  clearBtn.addEventListener("click", function (e) {
    // if ((myPlanCards = []) == "") {
    //   Swal.fire({
    //     icon: "warning",
    //     title: "No Plans",
    //     text: "There are no saved plans to clear.",
    //   });
    // }

    Swal.fire({
      title: "Clear All Plans?",
      text: "This will permanently delete all your saved plans. This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, clear all!",
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("myPlanCards");
        myPlanCards = localStorage.getItem("myPlanCards") || [];
        displayAllPlans(myPlanCards);

        Swal.fire({
          title: "Cleared!",
          text: "All your plans have been removed.",
          icon: "success",
          showConfirmButton: false,
          timer: 1500,
        });

        //         if (plansContent.length === 0) {
        // document.querySelector("#plans-content").innerHTML = `
        //         <div class="empty-state">
        //                 <div class="empty-icon"><i class="fa-solid fa-heart-crack"></i></div>
        //                 <h3>No Saved Plans Yet</h3>
        //                 <p>Start exploring and save holidays, events, or long weekends you like!</p>
        //                 <button class="btn-primary" id="start-exploring-btn">
        //                   <i class="fa-solid fa-compass"></i> Start Exploring
        //                 </button>`;
        //         }
      }
    });
  });
  
  updateNotification();
}
clearPlans();

function updateNotification() {
  plansCount.classList.remove("hidden");
  plansCount.textContent = myPlanCards.length;

  statSaved.textContent = myPlanCards.length;

  if (myPlanCards.length === 0) {
    plansCount.classList.add("hidden");
    document.querySelector("#plans-content").innerHTML = `
        <div class="empty-state">
                <div class="empty-icon"><i class="fa-solid fa-heart-crack"></i></div>
                <h3>No Saved Plans Yet</h3>
                <p>Start exploring and save holidays, events, or long weekends you like!</p>
                <button class="btn-primary" id="start-exploring-myplans-btn">
                  <i class="fa-solid fa-compass"></i> Start Exploring
                </button>`;
  } else {
    plansCount.classList.remove("hidden");
  }

  filterAllCount.textContent = myPlanCards.length;
filterHolidayCount.textContent = myPlanCards.filter(
  (item) => item.type === "Holiday",
).length;
filterEventCount.textContent = myPlanCards.filter(
  (item) => item.type === "Event",
).length;
filterLwCount.textContent = myPlanCards.filter(
  (item) => item.type === "LongWeekend",
).length;
}

function showStartExploringBtn() {
  holidaysContent.innerHTML = `
        <div class="empty-state">
                <div class="empty-icon"><i class="fa-solid fa-heart-crack"></i></div>
                <h3>No Saved Plans Yet</h3>
                <p>Start exploring and save holidays, events, or long weekends you like!</p>
                <button class="btn-primary" id="start-exploring-holidays-btn">
                  <i class="fa-solid fa-compass"></i> Start Exploring
                </button>`;
  eventsContent.innerHTML = `
        <div class="empty-state">
                <div class="empty-icon"><i class="fa-solid fa-heart-crack"></i></div>
                <h3>No Saved Plans Yet</h3>
                <p>Start exploring and save holidays, events, or long weekends you like!</p>
                <button class="btn-primary" id="start-exploring-events-btn">
                  <i class="fa-solid fa-compass"></i> Start Exploring
                </button>`;
  weatherContent.innerHTML = `
        <div class="empty-state">
                <div class="empty-icon"><i class="fa-solid fa-heart-crack"></i></div>
                <h3>No Saved Plans Yet</h3>
                <p>Start exploring and save holidays, events, or long weekends you like!</p>
                <button class="btn-primary" id="start-exploring-weather-btn">
                  <i class="fa-solid fa-compass"></i> Start Exploring
                </button>`;
  lwContent.innerHTML = `
        <div class="empty-state">
                <div class="empty-icon"><i class="fa-solid fa-heart-crack"></i></div>
                <h3>No Saved Plans Yet</h3>
                <p>Start exploring and save holidays, events, or long weekends you like!</p>
                <button class="btn-primary" id="start-exploring-lw-btn">
                  <i class="fa-solid fa-compass"></i> Start Exploring
                </button>`;
  sunTimesContent.innerHTML = `
        <div class="empty-state">
                <div class="empty-icon"><i class="fa-solid fa-heart-crack"></i></div>
                <h3>No Saved Plans Yet</h3>
                <p>Start exploring and save holidays, events, or long weekends you like!</p>
                <button class="btn-primary" id="start-exploring-suntimes-btn">
                  <i class="fa-solid fa-compass"></i> Start Exploring
                </button>`;
}
showStartExploringBtn();

let exploringHolidaysBtn = document.querySelector(
  "#start-exploring-holidays-btn",
);
let exploringEventsBtn = document.querySelector("#start-exploring-events-btn");
let exploringWeatherBtn = document.querySelector(
  "#start-exploring-weather-btn",
);
let exploringLwBtn = document.querySelector("#start-exploring-lw-btn");
let exploringSuntimesBtn = document.querySelector(
  "#start-exploring-suntimes-btn",
);
let exploringMyplansBtn = document.querySelector(
  "#start-exploring-myplans-btn",
);
let allViews = document.querySelectorAll(".view");

function goToDashboard() {
  allViews.forEach((view) => {
    view.classList.remove("active");
  });

  dashboardView.classList.add("active");
}

let filterCount = document.querySelectorAll(".plan-filter");

function myPlansFilter(e) {
  filterCount.forEach((filter) => {
    filter.classList.remove("active");
  });

  e.currentTarget.classList.add("active");
}

filterCount.forEach((filter) => {
  filter.addEventListener("click", myPlansFilter);
});

// exploringHolidaysBtn.addEventListener("click", goToDashboard);
// exploringEventsBtn.addEventListener("click", goToDashboard);
// exploringWeatherBtn.addEventListener("click", goToDashboard);
// exploringLwBtn.addEventListener("click", goToDashboard);
// exploringSuntimesBtn.addEventListener("click", goToDashboard);
// exploringMyplansBtn.addEventListener("click", goToDashboard);

// dashboardView.classList.add("active")
// dashboardView.classList.remove("view")
// holidaysView.classList.remove("active")
// holidaysView.classList.add("view")
// eventsView.classList.remove("active")
// eventsView.classList.add("view")
// weatherView.classList.remove("active")
// weatherView.classList.add("view")
// longWeekendsView.classList.remove("active")
// longWeekendsView.classList.add("view")
// currencyView.classList.remove("active")
// currencyView.classList.add("view")
// sunTimesView.classList.remove("active")
// sunTimesView.classList.add("view")
// myPlansView.classList.remove("active")
// myPlansView.classList.add("view")

// exploringEventsBtn.addEventListener("click", function() {

// })
// exploringWeatherBtn.addEventListener("click", function() {

// })
// exploringLwBtn.addEventListener("click", function() {

// })
// exploringSuntimesBtn.addEventListener("click", function() {

// })

// =============================================================================
// =============================================================================

// EVENTS //

sidebarBtn.forEach(function (sidBtn) {
  sidBtn.addEventListener("click", function (e) {
    sidebarBtn.forEach((sidBtn) => sidBtn.classList.remove("active"));

    sidBtn.classList.add("active");

    sections.forEach((secBtn) => secBtn.classList.remove("active"));

    const view = this.dataset.view;

    document.querySelector("#" + view + "-view").classList.add("active");
  });
});

globalCountry.addEventListener("change", async function (e) {
  await getCountriesdetails(this.value);
  selectedDestination.style.display = "flex";
  dashboardCountryHeader.style.display = "none";

  // countryInfoPlaceholder.style.display = "flex";
  // if ((e.currentTarget.value = this.value)) {
  //   getCountriesdetails(this.value);
  //   selectedDestination.style.display = "flex";
  //   dashboardCountryHeader.style.display = "none";
  // } else {
  //   selectedDestination.style.display = "none";
  //   dashboardCountryHeader.style.display = "none";
  // }
});

selectedDestination.addEventListener("click", function (e) {
  // console.log("dfdfd");

  selectedDestination.style.display = "none";
  dashboardCountryHeader.style.display = "none";

  globalCountry.value = "";
});

// globalYear.addEventListener("change", function () {
//   displayAllHolidays(this.value);
// });

globalSearchBtn.addEventListener("click", async function () {
  if (globalCountry.value === "") {
    Swal.fire({
      title: "Please select a country first!",
      icon: "info",
      draggable: true,
    });

    return;
  }

  dashboardCountryHeader.style.display = "block";
  countryInfoPlaceholder.style.display = "none";

  let countryCode = document.querySelector("#global-country").value;
  let year = document.querySelector("#global-year").value;

  await getHolidays(countryCode, year);
  await getEvents(countryCode);
  await getLongWeekends(countryCode, year);

  // await getWeather(lat, lng)
  // await getExchangeRates();
  // document.querySelector("#currency-from").style.display = "block";
  // document.querySelector("#currency-to").style.display = "block";

  // console.log(countryCode);
  // console.log(year);
  // console.log(getHolidays);

  // if (globalCountry.value == "") {
  //   selectedDestination.style.display = "none";
  //   dashboardCountryHeader.style.display = "none";
  //   countryInfoPlaceholder.style.display = "flex";
  // } else {
  //   dashboardCountryHeader.style.display = "block";
  //   countryInfoPlaceholder.style.display = "none";
  // }
});

document.addEventListener("click", function (e) {
  if (e.target.closest("#start-exploring-holidays-btn")) {
    goToDashboard();
  }
  if (e.target.closest("#start-exploring-events-btn")) {
    goToDashboard();
  }
  if (e.target.closest("#start-exploring-weather-btn")) {
    goToDashboard();
  }
  if (e.target.closest("#start-exploring-lw-btn")) {
    goToDashboard();
  }
  if (e.target.closest("#start-exploring-suntimes-btn")) {
    goToDashboard();
  }
  if (e.target.closest("#start-exploring-myplans-btn")) {
    goToDashboard();
  }
});



displayAllPlans(myPlanCards);

planFilterAll.addEventListener("click", function () {
  displayAllPlans(myPlanCards);
});

planFilterHoliday.addEventListener("click", function () {
  let holiday = myPlanCards.filter((plan) => plan.type === "Holiday");
  displayAllPlans(holiday);
});

planFilterEvent.addEventListener("click", function () {
  let event = myPlanCards.filter((plan) => plan.type === "Event");
  displayAllPlans(event);
});

planFilterLongweekend.addEventListener("click", function () {
  let longweekend = myPlanCards.filter((plan) => plan.type === "LongWeekend");
  displayAllPlans(longweekend);
});

// let from = document.querySelector("#currency-from").value;

// let to = document.querySelector("#currency-to").value;

// let amount = document.querySelector("#currency-amount").value;
