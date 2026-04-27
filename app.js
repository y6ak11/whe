

   const el = (id) => document.getElementById(id);

   const UI = {
     sky: document.getElementById("sky"),
     fx: el("fx"),
   
     time: el("time"),
     date: el("date"),
   
     placePill: el("placePill"),
     statusPill: el("statusPill"),
     outdoorPill: el("outdoorPill"),
   
     tempNow: el("tempNow"),
     hiLo: el("hiLo"),
     windNow: el("windNow"),
     humidityNow: el("humidityNow"),
     precipNow: el("precipNow"),
   
     sunrise: el("sunrise"),
     sunset: el("sunset"),
     tz: el("tz"),
     updatedAt: el("updatedAt"),
   
     forecastGrid: el("forecastGrid"),
   
     cityInput: el("cityInput"),
     btnSearch: el("btnSearch"),
     btnLocate: el("btnLocate"),
     btnLang: el("btnLang"),
   
     sceneIcon: el("sceneIcon"),
     sceneName: el("sceneName"),
   
     adviceList: el("adviceList"),
     warningList: el("warningList"),
     bestDays: el("bestDays"),
   
     // i18n nodes
     t_brand: el("t_brand"),
     t_sub: el("t_sub"),
     t_locate: el("t_locate"),
     t_search: el("t_search"),
     t_wind: el("t_wind"),
     t_hum: el("t_hum"),
     t_precip: el("t_precip"),
     t_hint: el("t_hint"),
     t_sunrise: el("t_sunrise"),
     t_sunset: el("t_sunset"),
     t_tz: el("t_tz"),
     t_smart: el("t_smart"),
     t_todayAdvice: el("t_todayAdvice"),
     t_warnings: el("t_warnings"),
     t_bestDays: el("t_bestDays"),
     t_7days: el("t_7days"),
     t_hover: el("t_hover"),
     t_footer: el("t_footer"),
   };
   
   const DAYS_AR = ["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
   const DAYS_EN = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
   
   let lang = "ar";
   let liveTZ = null;
   
   const I18N = {
     ar: {
       brand: "WeatherAI",
       locate: "موقعي",
       search: "بحث",
       wind: "الرياح",
       hum: "الرطوبة",
       precip: "هطول",
       hint: "* البيانات حقيقية من Open-Meteo. استخدم “موقعي” أو اكتب اسم مدينة.",
       sunrise: "شروق",
       sunset: "غروب",
       tz: "المنطقة الزمنية",
       smart: "التوصيات الذكية",
       todayAdvice: "نصيحة اليوم",
       warnings: "تحذيرات",
       bestDays: "أفضل أيام للخروج",
       sevenDays: "توقعات 7 أيام",
       hover: "مرّر على أي يوم لتغيير المشهد",
       footer: "— Graduation Project: Weather Forecast with Smart Recommendations",
       updated: "آخر تحديث",
       okNow: "✅ مناسب للخروج",
       warnNow: "⚠️ خروج بحذر",
       badNow: "⛔ غير مناسب للخروج",
       badges: { ok: "مناسب للخروج", warn: "بحذر", bad: "غير مناسب" },
       advice: {
         hydrate: "اشرب ماء كافي خصوصًا إذا الحرارة مرتفعة.",
         umbrella: "خذ مظلة/معطف مطر.",
         layers: "البس طبقات لأن الجو بارد.",
         windCare: "انتبه من الرياح القوية خصوصًا على الطرق.",
         bestTime: "أفضل وقت للخروج غالبًا يكون قبل الغروب بساعتين."
       },
       warn: {
         thunder: "عواصف رعدية محتملة — تجنب الأماكن المفتوحة.",
         heavyRain: "مطر غزير متوقع — احذر تجمعات المياه.",
         strongWind: "رياح قوية — قيادة بحذر.",
         heat: "حرارة عالية — تجنب الشمس وقت الظهيرة.",
         cold: "برودة ملحوظة — انتبه للأطفال وكبار السن."
       },
       noWarn: "لا توجد تحذيرات مهمة اليوم."
     },
     en: {
       brand: "WeatherAI",
       sub: "7-Day forecast — Smart tips + warnings",
       locate: "My location",
       search: "Search",
       wind: "Wind",
       hum: "Humidity",
       precip: "Precip",
       hint: "* Real data from Open-Meteo. Use “My location” or type a city.",
       sunrise: "Sunrise",
       sunset: "Sunset",
       tz: "Time zone",
       smart: "Smart Recommendations",
       todayAdvice: "Today’s advice",
       warnings: "Warnings",
       bestDays: "Best days to go out",
       sevenDays: "7-Day forecast",
       hover: "Hover any day to change the scene",
       footer: "— Graduation Project: Weather Forecast with Smart Recommendations",
       updated: "Updated",
       okNow: "✅ Good to go out",
       warnNow: "⚠️ Go out with caution",
       badNow: "⛔ Not suitable to go out",
       badges: { ok: "Good to go out", warn: "Caution", bad: "Not suitable" },
       advice: {
         hydrate: "Stay hydrated, especially if it’s hot.",
         umbrella: "Bring an umbrella / raincoat.",
         layers: "Wear layers—cold conditions expected.",
         windCare: "Watch out for strong winds (driving/walking).",
         bestTime: "Best time to go out is usually ~2 hours before sunset."
       },
       warn: {
         thunder: "Thunderstorms possible — avoid open areas.",
         heavyRain: "Heavy rain expected — watch for flooding.",
         strongWind: "Strong winds — drive carefully.",
         heat: "High heat — avoid midday sun.",
         cold: "Noticeable cold — take extra care."
       },
       noWarn: "No major warnings today."
     }
   };
   
   function applyLanguage() {
     const t = I18N[lang];
     document.documentElement.lang = lang;
     document.documentElement.dir = (lang === "ar") ? "rtl" : "ltr";
   
     UI.t_brand.textContent = t.brand;
     UI.t_sub.textContent = t.sub;
     UI.t_locate.textContent = t.locate;
     UI.t_search.textContent = t.search;
     UI.t_wind.textContent = t.wind;
     UI.t_hum.textContent = t.hum;
     UI.t_precip.textContent = t.precip;
     UI.t_hint.textContent = t.hint;
     UI.t_sunrise.textContent = t.sunrise;
     UI.t_sunset.textContent = t.sunset;
     UI.t_tz.textContent = t.tz;
     UI.t_smart.textContent = t.smart;
     UI.t_todayAdvice.textContent = t.todayAdvice;
     UI.t_warnings.textContent = t.warnings;
     UI.t_bestDays.textContent = t.bestDays;
     UI.t_7days.textContent = t.sevenDays;
     UI.t_hover.textContent = t.hover;
     UI.t_footer.textContent = t.footer;
   
     UI.cityInput.placeholder = (lang === "ar")
       ? "اكتب اسم المدينة (مثال: Kirkuk)"
       : "Type a city (e.g., Kirkuk)";
   }
   
   function formatTimeForTZ(date, timeZone) {
     return new Intl.DateTimeFormat(lang === "ar" ? "ar-IQ" : "en-US", {
       timeZone, hour: "2-digit", minute: "2-digit", hour12: true,
     }).format(date);
   }
   
   function formatDateForTZ(date, timeZone) {
     return new Intl.DateTimeFormat(lang === "ar" ? "ar-IQ" : "en-US", {
       timeZone, weekday: "long", year: "numeric", month: "long", day: "2-digit",
     }).format(date);
   }
   
   function formatShortDate(dateStr) {
     const d = new Date(dateStr + "T00:00:00");
     const day = d.getDate().toString().padStart(2, "0");
     const month = (d.getMonth() + 1).toString().padStart(2, "0");
     return `${day}/${month}`;
   }
   function dayNameFromDateStr(dateStr) {
     const d = new Date(dateStr + "T00:00:00");
     const idx = d.getDay();
     return (lang === "ar") ? DAYS_AR[idx] : DAYS_EN[idx];
   }
   
   /* ---- WMO code mapping (Open-Meteo) ---- */
   function weatherFromCode(code) {
     const map = (key, arTxt, enTxt, icon) => ({ key, ar: arTxt, en: enTxt, icon });
   
     if (code === 0) return map("clear","صحو","Clear","☀️");
     if (code === 1) return map("mostly_clear","غالباً صحو","Mostly clear","🌤️");
     if (code === 2) return map("partly_cloudy","غائم جزئياً","Partly cloudy","⛅");
     if (code === 3) return map("cloudy","غائم","Cloudy","☁️");
     if ([45,48].includes(code)) return map("fog","ضباب","Fog","🌫️");
     if ([51,53,55,56,57].includes(code)) return map("drizzle","رذاذ","Drizzle","🌦️");
     if ([61,63,65].includes(code)) return map("rain","مطر","Rain","🌧️");
     if ([66,67].includes(code)) return map("freezing_rain","مطر متجمد","Freezing rain","🌧️");
     if ([71,73,75,77].includes(code)) return map("snow","ثلج","Snow","🌨️");
     if ([80,81,82].includes(code)) return map("showers","زخات مطر","Showers","🌧️");
     if ([85,86].includes(code)) return map("snow_showers","زخات ثلج","Snow showers","🌨️");
     if ([95,96,99].includes(code)) return map("thunder","رعد/عواصف","Thunderstorms","⛈️");
   
     return map("unknown","غير معروف","Unknown","🌡️");
   }
   
   /* ===== FX ===== */
   function clearFX(){ UI.fx.innerHTML = ""; }
   
   function makeRain(intensity = 80) {
     clearFX();
     for (let i = 0; i < intensity; i++) {
       const d = document.createElement("div");
       d.className = "drop";
       d.style.left = (Math.random() * 100) + "vw";
       d.style.animationDuration = (0.55 + Math.random() * 0.9) + "s";
       d.style.animationDelay = (Math.random() * 1.2) + "s";
       d.style.opacity = (0.30 + Math.random() * 0.40).toFixed(2);
       UI.fx.appendChild(d);
     }
   }
   function makeSnow(intensity = 55) {
     clearFX();
     for (let i = 0; i < intensity; i++) {
       const f = document.createElement("div");
       f.className = "flake";
       const size = 3 + Math.random() * 6;
       f.style.left = (Math.random() * 100) + "vw";
       f.style.width = size + "px";
       f.style.height = size + "px";
       f.style.animationDuration = (2.6 + Math.random() * 4.0) + "s";
       f.style.animationDelay = (Math.random() * 1.8) + "s";
       f.style.opacity = (0.45 + Math.random() * 0.5).toFixed(2);
       UI.fx.appendChild(f);
     }
   }
   function makeClouds(count = 7) {
     clearFX();
     for (let i = 0; i < count; i++) {
       const c = document.createElement("div");
       c.className = "cloud";
       c.style.top = (5 + Math.random() * 55) + "%";
       c.style.left = (-35 - Math.random() * 50) + "vw";
       const scale = 0.62 + Math.random() * 1.28;
       c.style.transform = `scale(${scale})`;
       c.style.opacity = (0.22 + Math.random() * 0.30).toFixed(2);
       const dur = 18 + Math.random() * 28;
       c.style.animationDuration = dur + "s";
       c.style.animationDelay = (-Math.random() * dur) + "s";
       UI.fx.appendChild(c);
     }
   }
   function makeThunder() {
     makeRain(90);
     const flash = document.createElement("div");
     flash.className = "flash";
     UI.fx.appendChild(flash);
   }
   
   function applyScene(sceneKey, label, icon) {
     UI.sceneName.textContent = label;
     UI.sceneIcon.textContent = icon;
   
     if (sceneKey === "thunder") return makeThunder();
     if (["rain","showers","drizzle","freezing_rain"].includes(sceneKey)) return makeRain(80);
     if (["snow","snow_showers"].includes(sceneKey)) return makeSnow(55);
     if (["cloudy","partly_cloudy","fog"].includes(sceneKey)) return makeClouds(7);
     return clearFX();
   }
   
   /* ===== Day/Night auto (REAL by timezone) ===== */
   function setDayNightByTZ(timeZone, sunriseISO, sunsetISO) {
     // safest: use sunrise/sunset for that location (real), not just hour
     // sunriseISO/sunsetISO are ISO strings from API
     try {
       const now = new Date();
       const sunrise = new Date(sunriseISO);
       const sunset = new Date(sunsetISO);
   
       // Compare in UTC timestamps (they are absolute)
       const isNight = (now.getTime() < sunrise.getTime()) || (now.getTime() > sunset.getTime());
       UI.sky.dataset.mode = isNight ? "night" : "day";
     } catch {
       // fallback: hour in timezone
       const hour = new Intl.DateTimeFormat("en-US", { timeZone, hour: "2-digit", hour12: false })
         .formatToParts(new Date()).find(p => p.type === "hour")?.value;
       const h = Number(hour ?? 12);
       UI.sky.dataset.mode = (h >= 18 || h < 6) ? "night" : "day";
     }
   }
   
   /* ===== API ===== */
   async function geocodeCity(name) {
     const url = new URL("https://geocoding-api.open-meteo.com/v1/search");
     url.searchParams.set("name", name);
     url.searchParams.set("count", "1");
     url.searchParams.set("language", "en");
     url.searchParams.set("format", "json");
   
     const res = await fetch(url);
     if (!res.ok) throw new Error("Geocoding failed");
     const data = await res.json();
     if (!data.results?.length) throw new Error("City not found");
     return data.results[0];
   }
   
   async function fetchForecast(lat, lon) {
     const url = new URL("https://api.open-meteo.com/v1/forecast");
     url.searchParams.set("latitude", lat);
     url.searchParams.set("longitude", lon);
     url.searchParams.set("timezone", "auto");
     url.searchParams.set("current", "temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m");
     url.searchParams.set("daily", "weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max,sunrise,sunset");
     url.searchParams.set("forecast_days", "7");
   
     const res = await fetch(url);
     if (!res.ok) throw new Error("Forecast fetch failed");
     return res.json();
   }
   
   /* ===== Smart scoring ===== */
   function computeOutingScore(day) {
     let score = 100;
   
     const tAvg = (day.tMax + day.tMin) / 2;
     if (tAvg >= 24 && tAvg <= 30) score -= 0;
     else if (tAvg >= 18 && tAvg < 24) score -= 6;
     else if (tAvg > 30 && tAvg <= 36) score -= 12;
     else if (tAvg > 36) score -= 22;
     else if (tAvg >= 10 && tAvg < 18) score -= 12;
     else score -= 22;
   
     if (day.precip >= 12) score -= 30;
     else if (day.precip >= 5) score -= 18;
     else if (day.precip >= 1) score -= 8;
   
     if (day.windMax >= 45) score -= 24;
     else if (day.windMax >= 30) score -= 14;
     else if (day.windMax >= 22) score -= 8;
   
     if (day.codeKey === "thunder") score -= 35;
     if (["snow","snow_showers","freezing_rain"].includes(day.codeKey)) score -= 22;
     if (day.codeKey === "fog") score -= 10;
   
     return Math.max(0, Math.min(100, score));
   }
   function classifyOuting(score) {
     if (score >= 70) return "ok";
     if (score >= 45) return "warn";
     return "bad";
   }
   function pushLi(ul, text) {
     const li = document.createElement("li");
     li.textContent = text;
     ul.appendChild(li);
   }
   function buildAdviceAndWarnings(today) {
     const t = I18N[lang];
     UI.adviceList.innerHTML = "";
     UI.warningList.innerHTML = "";
   
     pushLi(UI.adviceList, t.advice.bestTime);
     if (today.tMax >= 34) pushLi(UI.adviceList, t.advice.hydrate);
     if (today.tMin <= 8) pushLi(UI.adviceList, t.advice.layers);
     if (today.precip >= 1 || ["rain","showers","drizzle","thunder","freezing_rain"].includes(today.codeKey)) {
       pushLi(UI.adviceList, t.advice.umbrella);
     }
     if (today.windMax >= 28) pushLi(UI.adviceList, t.advice.windCare);
   
     let hasWarn = false;
     if (today.codeKey === "thunder") { pushLi(UI.warningList, t.warn.thunder); hasWarn = true; }
     if (today.precip >= 12) { pushLi(UI.warningList, t.warn.heavyRain); hasWarn = true; }
     if (today.windMax >= 45) { pushLi(UI.warningList, t.warn.strongWind); hasWarn = true; }
     if (today.tMax >= 40) { pushLi(UI.warningList, t.warn.heat); hasWarn = true; }
     if (today.tMin <= 3) { pushLi(UI.warningList, t.warn.cold); hasWarn = true; }
   
     if (!hasWarn) pushLi(UI.warningList, t.noWarn);
   }
   
   /* ===== Render ===== */
   function renderAll(placeLabel, data) {
     const t = I18N[lang];
     const tz = data.timezone || "auto";
     liveTZ = tz;
     UI.tz.textContent = tz;
   
     const c = data.current;
     const wNow = weatherFromCode(c.weather_code);
     const wLabelNow = (lang === "ar") ? wNow.ar : wNow.en;
   
     const d = data.daily;
   
     // day/night using sunrise/sunset of TODAY (real)
     setDayNightByTZ(tz, d.sunrise[0], d.sunset[0]);
   
     UI.placePill.textContent = `📌 ${placeLabel}`;
     UI.statusPill.textContent = `${wNow.icon} ${wLabelNow}`;
   
     UI.tempNow.textContent = Math.round(c.temperature_2m);
   
     UI.windNow.textContent = `${Math.round(c.wind_speed_10m)} km/h`;
     UI.humidityNow.textContent = `${Math.round(c.relative_humidity_2m)}%`;
     UI.precipNow.textContent = `${(c.precipitation ?? 0).toFixed(1)} mm`;
   
     UI.hiLo.textContent = (lang === "ar")
       ? `العظمى ${Math.round(d.temperature_2m_max[0])}° • الصغرى ${Math.round(d.temperature_2m_min[0])}°`
       : `H ${Math.round(d.temperature_2m_max[0])}° • L ${Math.round(d.temperature_2m_min[0])}°`;
   
     UI.sunrise.textContent = new Intl.DateTimeFormat(lang === "ar" ? "ar-IQ" : "en-US", {
       timeZone: tz, hour: "2-digit", minute: "2-digit", hour12: true
     }).format(new Date(d.sunrise[0]));
     UI.sunset.textContent = new Intl.DateTimeFormat(lang === "ar" ? "ar-IQ" : "en-US", {
       timeZone: tz, hour: "2-digit", minute: "2-digit", hour12: true
     }).format(new Date(d.sunset[0]));
   
     applyScene(wNow.key, wLabelNow, wNow.icon);
   
     UI.updatedAt.textContent =
       `${t.updated}: ${formatTimeForTZ(new Date(), tz)} — ${formatDateForTZ(new Date(), tz)}`;
   
     // Build days
     const days = [];
     for (let i = 0; i < 7; i++) {
       const wi = weatherFromCode(d.weather_code[i]);
       const obj = {
         i,
         dateStr: d.time[i],
         name: dayNameFromDateStr(d.time[i]),
         shortDate: formatShortDate(d.time[i]),
         icon: wi.icon,
         codeKey: wi.key,
         wLabel: (lang === "ar") ? wi.ar : wi.en,
         tMax: Math.round(d.temperature_2m_max[i]),
         tMin: Math.round(d.temperature_2m_min[i]),
         windMax: Math.round(d.wind_speed_10m_max[i]),
         precip: +(d.precipitation_sum?.[i] ?? 0),
       };
       obj.score = computeOutingScore(obj);
       obj.out = classifyOuting(obj.score);
       days.push(obj);
     }
   
     // Outdoor pill
     const today = days[0];
     UI.outdoorPill.classList.remove("pill--ok","pill--warn","pill--bad");
     UI.outdoorPill.textContent = (today.out === "ok") ? t.okNow : (today.out === "warn" ? t.warnNow : t.badNow);
     UI.outdoorPill.classList.add(today.out === "ok" ? "pill--ok" : today.out === "warn" ? "pill--warn" : "pill--bad");
   
     // Advice + warnings
     buildAdviceAndWarnings(today);
   
     // Best days top 3
     const best = [...days].sort((a,b)=> b.score - a.score).slice(0,3);
     UI.bestDays.innerHTML = "";
     for (const b of best) {
       const tag = document.createElement("div");
       tag.className = "tag";
       tag.textContent = `⭐ ${b.name} • ${b.wLabel} • ${Math.round(b.score)}/100`;
       UI.bestDays.appendChild(tag);
     }
   
     // Cards
     UI.forecastGrid.innerHTML = "";
     for (const day of days) {
       const badgeText = t.badges[day.out];
       const badgeClass = day.out;
   
       const card = document.createElement("div");
       card.className = "day";
       card.innerHTML = `
         <div class="day__top">
           <div>
             <div class="day__name">${day.name}</div>
             <div class="day__date">${day.shortDate}</div>
           </div>
           <div class="day__icon" title="${day.wLabel}">${day.icon}</div>
         </div>
   
         <div class="day__temp">
           <div>↑ ${day.tMax}°</div>
           <div class="muted">↓ ${day.tMin}°</div>
         </div>
   
         <div class="day__desc">
           ${day.wLabel} • ${t.wind}: ${day.windMax} km/h • ${t.precip}: ${day.precip.toFixed(1)} mm
         </div>
   
         <div class="day__badge ${badgeClass}">
           ${(day.out === "ok") ? "✅" : (day.out === "warn") ? "⚠️" : "⛔"} ${badgeText} • ${Math.round(day.score)}/100
         </div>
       `;
   
       card.addEventListener("mouseenter", () => {
         applyScene(day.codeKey, day.wLabel, day.icon);
         UI.statusPill.textContent = `${day.icon} ${day.wLabel} — ${day.name}`;
       });
       card.addEventListener("mouseleave", () => {
         applyScene(wNow.key, wLabelNow, wNow.icon);
         UI.statusPill.textContent = `${wNow.icon} ${wLabelNow}`;
       });
   
       UI.forecastGrid.appendChild(card);
     }
   }
   
   /* ===== Clock ===== */
   function startClock() {
     setInterval(() => {
       const tz = liveTZ || Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Baghdad";
       UI.time.textContent = formatTimeForTZ(new Date(), tz);
       UI.date.textContent = formatDateForTZ(new Date(), tz);
     }, 1000);
   }
   
   /* ===== Controllers ===== */
   async function loadByCity(cityName) {
     UI.btnSearch.disabled = true;
     UI.btnLocate.disabled = true;
     UI.btnSearch.textContent = (lang === "ar") ? "جاري..." : "Loading...";
     try {
       const g = await geocodeCity(cityName);
       const placeLabel = `${g.name}${g.admin1 ? " • " + g.admin1 : ""}${g.country ? " • " + g.country : ""}`;
       const data = await fetchForecast(g.latitude, g.longitude);
       renderAll(placeLabel, data);
     } catch (e) {
       alert((lang === "ar")
         ? "تعذر جلب الطقس. تأكد من اسم المدينة أو جرّب مرة أخرى."
         : "Could not fetch weather. Check the city name and try again.");
       console.error(e);
     } finally {
       UI.btnSearch.disabled = false;
       UI.btnLocate.disabled = false;
       UI.btnSearch.textContent = I18N[lang].search;
     }
   }
   
   async function loadByGeolocation() {
     if (!navigator.geolocation) {
       alert((lang === "ar") ? "المتصفح لا يدعم تحديد الموقع." : "Geolocation is not supported.");
       return;
     }
     UI.btnLocate.disabled = true;
     UI.btnLocate.textContent = (lang === "ar") ? "جاري..." : "Loading...";
     try {
       const pos = await new Promise((resolve, reject) => {
         navigator.geolocation.getCurrentPosition(resolve, reject, {
           enableHighAccuracy: true, timeout: 9000, maximumAge: 0,
         });
       });
   
       const lat = pos.coords.latitude;
       const lon = pos.coords.longitude;
   
       // Reverse geocode (best effort)
       const rev = new URL("https://geocoding-api.open-meteo.com/v1/reverse");
       rev.searchParams.set("latitude", lat);
       rev.searchParams.set("longitude", lon);
       rev.searchParams.set("count", "1");
       rev.searchParams.set("language", "en");
       rev.searchParams.set("format", "json");
       const r = await fetch(rev);
   
       let placeLabel = (lang === "ar")
         ? `موقعي الحالي (${lat.toFixed(3)}, ${lon.toFixed(3)})`
         : `My location (${lat.toFixed(3)}, ${lon.toFixed(3)})`;
   
       if (r.ok) {
         const j = await r.json();
         if (j.results?.length) {
           const p = j.results[0];
           placeLabel = `${p.name}${p.admin1 ? " • " + p.admin1 : ""}${p.country ? " • " + p.country : ""}`;
         }
       }
   
       const data = await fetchForecast(lat, lon);
       renderAll(placeLabel, data);
     } catch (e) {
       alert((lang === "ar") ? "لم يتم السماح بالموقع أو حدث خطأ." : "Location permission denied or an error occurred.");
       console.error(e);
     } finally {
       UI.btnLocate.disabled = false;
       UI.btnLocate.textContent = `📍 ${I18N[lang].locate}`;
     }
   }
   
   
   UI.btnSearch.addEventListener("click", () => {
     const city = UI.cityInput.value.trim();
     if (!city) {
       alert((lang === "ar") ? "اكتب اسم مدينة أولاً." : "Type a city first.");
       return;
     }
     loadByCity(city);
   });
   UI.cityInput.addEventListener("keydown", (e) => {
     if (e.key === "Enter") UI.btnSearch.click();
   });
   UI.btnLocate.addEventListener("click", loadByGeolocation);
   
   UI.btnLang.addEventListener("click", () => {
     lang = (lang === "ar") ? "en" : "ar";
     applyLanguage();
     const city = UI.cityInput.value.trim() || "Kirkuk";
     loadByCity(city);
   });
   
   /* ===== Boot ===== */
   applyLanguage();
   startClock();
   
   // Default: Kirkuk
   UI.cityInput.value = "Kirkuk";
   loadByCity("Kirkuk");
   