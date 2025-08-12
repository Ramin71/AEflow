// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', function () {
    // Initialize the map
    // Radar.initialize('prj_live_pk_1a6206dd0be79a8ee13dde67c513351d43da35f5');

    const map = L.map('map').setView([45.4215, -75.6972], 5); // Centered on Ottawa, Canada, zoomed out to show North America

    // Define Base Layers
    const streetMap = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
    });

    const satelliteMap = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
    });

    const topoMap = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
        maxZoom: 17,
        attribution: 'Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, <a href="http://viewfinderpanoramas.org">SRTM</a> | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC-BY-SA</a>)'
    });

    streetMap.addTo(map); // Add default layer

    const baseMaps = {
        "Streets": streetMap,
        "Satellite": satelliteMap,
        "Topography": topoMap
    };

    L.control.layers(baseMaps).addTo(map);

    console.log('Map initialized with layer control.');

    // --- Language Switching Logic ---
    const translations = {
        en: {
            name: "English",
            flag: "🇬🇧",
            appTitle: "Intelligent Routing System",
            language: "Language:",
            vehicleInfo: "Vehicle Information",
            vehicleType: "Vehicle Type:",
            motorcycle: "Motorcycle",
            car: "Car",
            van: "Van",
            truck: "Truck",
            electricCar: "Electric Car",
            fuelConsumption: "Fuel Consumption (L/100km):",
            fuelType: "Fuel Type:",
            electricity: "Electricity",
            gasoline: "Gasoline",
            superGasoline: "Super Gasoline",
            diesel: "Diesel",
            cng: "CNG",
            tripInfo: "Trip Information",
            origin: "Origin:",
            destination: "Destination:",
            findRoute: "Find Route",
            assessRisk: "Assess Route Risk",
            safetyRec: "Safety Recommendations",
            showWeather: "Display Route Weather",
            showTraffic: "Show Traffic",
            printDirections: "Print Directions",
            printableTitle: "Printable Directions",
            tripSummary: "Trip Summary",
            print: "Print",
            close: "Close",
            noRouteForPrinting: "Please find a route first before printing directions.",
            routeFinding: "Finding route...",
            routeError: "Could not find location. Please be more specific.",
            routeSuccess: "Route Found:",
            distance: "Distance:",
            duration: "Estimated Duration:",
            hours: "hours",
            enterOriginDest: "Please specify the origin and destination.",
            fuel: "Est. Fuel:",
            fuelPrice: "Fuel Price (per Liter):",
            fuelCost: "Est. Fuel Cost:",
            chargeCost: "Est. Charge Cost:",
            eta: "ETA:",
            gasStations: "Nearby Gas Stations:",
            useMyLocation: "Use My Location",
            showElevation: "Route Elevation Profile",
            elevationTitle: "Elevation Profile",
            settings: "Settings",
            settingsTitle: "Settings",
            searchRadius: "POI Search Radius:",
            searchPOI: "Search Nearby POI",
            poiSearchTitle: "Nearby POI Search",
            poiCategory: "Category:",
            poiSearching: "Processing and finding...",
            endSearch: "End Search",
            poiFuel: "Gas Station",
            poiEVCharging: "EV Charging Station",
            poiCarRepair: "Car Repair",
            poiRestaurant: "Restaurant",
            poiHotel: "Hotel",
            poiTourism: "Tourist Attraction",
            poiDotOffice: "DOT Office",
            poiPolice: "Police Office",
            poiHospital: "Hospital",
            poiAtm: "ATM",
            poiParking: "Parking",
            poiPharmacy: "Pharmacy",
            myProfile: "My Profile",
            userInformation: "User Information",
            fullName: "Full Name",
            mobileNumber: "Mobile Number",
            nationalId: "National ID",
            licensePlate: "License Plate",
            save: "Save",
            emergencyBtn: "EMERGENCY",
            emergencyTitle: "Emergency Contact Guide",
            emergencyInstruction: "Immediately Call Your Local Emergency Number!",
            emergencyInfoH3: "Your Information",
            emergencyLocation: "Your Location:",
            emergencyName: "Name:",
            emergencyMobile: "Mobile:",
            emergencyCopy: "Copy Info",
            emergencyCall: "Call 911",
            trackGps: "Start GPS Tracking",
            trackGpsStop: "Stop GPS Tracking",
            saveRoute: "Save Route",
            savedRoutesTitle: "Saved Routes",
            savedRoutesDefault: "Select a route to load",
            loadRoute: "Load Route",
            deleteRoute: "Delete Route",
            exportGpx: "Export as GPX",
            exportCsv: "Export as CSV",
            dynamic: {
                alert_assessRisk_noRoute: 'Please find a route first to assess its risks.',
                risk_duration_extreme: "Extreme trip duration (>12 hours) significantly increases risk of driver fatigue.",
                risk_duration_long: "Long trip duration (8-12 hours) increases risk of driver fatigue.",
                risk_duration_moderate: "Moderate trip duration (4-8 hours) may lead to reduced focus.",
                risk_distance_very_long: "Very long distance (>1500 km) implies high potential for varied and unpredictable road conditions.",
                risk_distance_ev: "Long distance for an electric vehicle may pose a charging and range anxiety risk.",
                risk_weather_rain: 'Adverse Weather: Rain reported at destination, increasing risk of slippery roads.',
                risk_weather_snow: 'Hazardous Weather: Snow reported, indicating dangerous winter driving conditions.',
                risk_weather_visibility: 'Adverse Weather: Low visibility due to atmospheric conditions (e.g., fog, mist) reported.',
                risk_weather_freezing: 'Hazardous Weather: Freezing temperatures reported, risk of ice on roads.',
                risk_weather_high_temp: 'Extreme Weather: High temperatures (>35°C) can increase risk of vehicle overheating and driver fatigue.',
                risk_weather_unavailable: "Weather data is unavailable, introducing uncertainty. Use the weather feature for a better assessment.",
                risk_vehicle_motorcycle: "Motorcycle Travel: Rider is more exposed to weather and road hazards.",
                risk_vehicle_truck: "Heavy Vehicle: Trucks may have longer stopping distances and handling challenges in adverse conditions.",
                risk_generic_remote: "Potential for encountering remote areas with limited services (fuel, repairs).",
                risk_generic_road_work: "Increased likelihood of encountering unplanned road work or construction zones.",
                risk_level_label: 'Overall Risk Level:',
                risk_level_low: 'Low',
                risk_level_medium: 'Medium',
                risk_level_high: 'High',
                risk_level_very_high: 'Very High',
                risk_no_risks: 'No significant risks identified based on available data. Drive safely.',
                risk_score_label: 'AI Risk Score:',
                alert_safetyRec_noRoute: 'Please find a route first to get safety recommendations.',
                safety_rec_fetching: '<div class="loader"></div> Fetching latest elevation data...',
                safety_rec_check_vehicle: "Check tire pressure, oil, and coolant levels before departure.",
                safety_rec_plan_route: "Plan your route and inform someone of your itinerary.",
                safety_rec_phone: "Ensure your phone is fully charged and have a car charger available.",
                safety_rec_emergency_kit: "Pack an emergency kit (water, snacks, first-aid, flashlight).",
                safety_rec_adjust_self: "Adjust your mirrors, seat, and steering wheel for optimal comfort and control.",
                safety_rec_no_distractions: "Avoid distractions such as using your phone while driving.",
                safety_rec_seatbelt: "Always wear your seatbelt.",
                safety_rec_breaks: 'This is a {duration}-hour trip. Plan for at least {stops} short break(s) every 2-3 hours to prevent fatigue.',
                safety_rec_overnight: "For this long trip, consider an overnight stop to ensure you are well-rested.",
                safety_rec_adverse_weather: "Adverse weather is reported at your destination. Reduce speed and increase following distance accordingly.",
                safety_rec_freezing: "Freezing temperatures are reported. Be extremely cautious of black ice, especially on bridges, overpasses, and shaded areas.",
                safety_rec_elevation: "This route involves significant elevation changes. Be prepared for mountain driving, including using lower gears on steep descents to prevent brake overuse.",
                safety_rec_motorcycle: "As a motorcyclist, wear a helmet and full protective gear. Be extra vigilant for road hazards and adverse weather.",
                alert_insights_noRoute: 'Please find a route first to generate insights.',
                insights_weather_unavailable: "Weather data is not available. Please use the 'Display Route Weather' feature first.",
                insights_weather_main: 'The destination is currently experiencing {description} with a temperature of {temp}°C.',
                insights_weather_wet: " Expect wet or slippery conditions.",
                insights_weather_snow: " Snowfall is occuring; expect hazardous winter conditions.",
                insights_weather_high_temp: " High temperatures may affect vehicle performance and driver comfort.",
                insights_traffic_main: "Traffic patterns are highly variable. Expect congestion in metropolitan areas, especially during peak hours.",
                insights_traffic_delayed: " The estimated duration suggests some traffic delays are already factored into the route.",
                insights_traffic_light: " The estimated duration suggests light traffic conditions currently.",
                insights_risk_main: 'Overall risk assessment is <strong>{level}</strong>.',
                insights_risk_due_to: ' This is due to: {factors}',
                insights_risk_factor_fatigue_extreme: "extreme distance and duration, increasing the risk of driver fatigue.",
                insights_risk_factor_fatigue_long: "long duration, which can lead to driver fatigue.",
                insights_risk_factor_weather: "adverse weather conditions.",
                insights_risk_factor_motorcycle: "the inherent risks of motorcycle travel.",
                insights_safety_tip_check_vehicle: "Ensure your vehicle is thoroughly inspected and serviced before departure.",
                insights_safety_tip_breaks: "Take frequent short breaks every 2-3 hours to stretch and re-focus.",
                insights_safety_tip_alert: "Stay alert for changes in speed limits and road conditions.",
                insights_safety_tip_overnight: "Plan for at least one overnight stop to combat driver fatigue. Do not drive more than 10-12 hours in a day.",
                insights_safety_tip_adverse_weather: "Reduce speed and increase following distance due to adverse weather.",
                insights_safety_tip_motorcycle: "Always wear a helmet and appropriate protective gear.",
                insights_title_weather: '<h3>🌦️ Weather</h3>',
                insights_title_traffic: '<h3>🚦 Traffic Analysis</h3>',
                insights_title_risk: '<h3>🛡️ Risk Assessment</h3>',
                insights_title_safety: '<h3>📋 Safety Tips</h3>',
                risk_night_driving: "A significant portion of the drive will be at night, increasing fatigue risk and reducing visibility.",
                risk_segment_weather_rain: "Adverse Weather: Rain is forecast for a segment of your route.",
                risk_segment_weather_snow: "Hazardous Weather: Snow is forecast for a segment of your route, expect dangerous conditions.",
                risk_segment_weather_freezing: "Hazardous Weather: Freezing temperatures are expected in a segment of your route, increasing the risk of ice.",
                safety_rec_night_driving: "Since you will be driving at night, ensure your headlights are clean and functional, and take more frequent breaks.",
                safety_rec_segment_weather: "Prepare for changing weather conditions; check forecasts for specific areas along your route before departure.",
                continueOn: "Continue on {streetName}"
            }
        },
        fr: {
            name: "Français",
            flag: "🇫🇷",
            myProfile: "Mon Profil",
            userInformation: "Informations utilisateur",
            fullName: "Nom complet",
            mobileNumber: "Numéro de portable",
            nationalId: "ID national",
            licensePlate: "Plaque d'immatriculation",
            save: "Enregistrer",
            emergencyBtn: "URGENCE",
            emergencyTitle: "Guide de contact d'urgence",
            emergencyInstruction: "Appelez immédiatement votre numéro d'urgence local!",
            emergencyInfoH3: "Vos informations",
            emergencyLocation: "Votre emplacement:",
            emergencyName: "Nom:",
            emergencyMobile: "Mobile:",
            emergencyCopy: "Copier les infos",
            emergencyCall: "Appeler le 112",
            appTitle: "Système de Routage Intelligent",
            language: "Langue :",
            vehicleInfo: "Informations sur le véhicule",
            vehicleType: "Type de véhicule :",
            motorcycle: "Moto",
            car: "Voiture",
            van: "Fourgonnette",
            truck: "Camion",
            electricCar: "Voiture électrique",
            fuelConsumption: "Consommation (L/100km) :",
            fuelType: "Type de carburant :",
            electricity: "Électricité",
            gasoline: "Essence",
            superGasoline: "Super Essence",
            diesel: "Diesel",
            cng: "GNC",
            tripInfo: "Informations sur le voyage",
            origin: "Origine :",
            destination: "Destination :",
            findRoute: "Trouver l'itinéraire",
            assessRisk: "Évaluer le risque",
            safetyRec: "Conseils de sécurité",
            showWeather: "Afficher la météo du trajet",
            showTraffic: "Afficher le trafic",
            printDirections: "Imprimer les instructions",
            printableTitle: "Instructions imprimables",
            tripSummary: "Résumé du voyage",
            print: "Imprimer",
            close: "Fermer",
            noRouteForPrinting: "Veuillez d'abord trouver un itinéraire avant d'imprimer les instructions.",
            routeFinding: "Recherche d'itinéraire...",
            routeError: "Impossible de trouver le lieu. Soyez plus précis.",
            routeSuccess: "Itinéraire trouvé :",
            distance: "Distance :",
            duration: "Durée estimée :",
            hours: "heures",
            enterOriginDest: "Veuillez spécifier l'origine et la destination.",
            fuel: "Carburant est.:",
            fuelPrice: "Prix du carburant (par litre):",
            fuelCost: "Coût est. du carburant:",
            chargeCost: "Coût est. de charge:",
            eta: "HAP:",
            gasStations: "Stations-service à proximité:",
            useMyLocation: "Utiliser ma position",
            showElevation: "Profil d'altitude du trajet",
            elevationTitle: "Profil d'altitude",
            settings: "Paramètres",
            settingsTitle: "Paramètres",
            searchRadius: "Rayon de recherche des POI:",
            searchPOI: "Rechercher des POI à proximité",
            poiSearchTitle: "Recherche de POI à proximité",
            poiCategory: "Catégorie :",
            poiSearching: "Traitement et recherche...",
            endSearch: "Terminer la recherche",
            poiFuel: "Station-service",
            poiEVCharging: "Station de recharge EV",
            poiCarRepair: "Réparation automobile",
            poiRestaurant: "Restaurant",
            poiHotel: "Hôtel",
            poiTourism: "Attraction touristique",
            poiDotOffice: "Bureau du DOT",
            poiPolice: "Poste de police",
            poiHospital: "Hôpital",
            poiAtm: "Distributeur de billets",
            poiParking: "Parking",
            poiPharmacy: "Pharmacie",
            trackGps: "Start GPS Tracking",
            trackGpsStop: "Stop GPS Tracking",
            saveRoute: "Save Route",
            savedRoutesTitle: "Saved Routes",
            savedRoutesDefault: "Select a route to load",
            loadRoute: "Load Route",
            deleteRoute: "Delete Route",
            exportGpx: "Export as GPX",
            exportCsv: "Export as CSV"
        },
        es: {
            name: "Español",
            flag: "🇪🇸",
            saveRoute: "Save Route",
            savedRoutesTitle: "Saved Routes",
            savedRoutesDefault: "Select a route to load",
            loadRoute: "Load Route",
            deleteRoute: "Delete Route",
            exportGpx: "Export as GPX",
            exportCsv: "Export as CSV",
            myProfile: "Mi Perfil",
            userInformation: "Información del Usuario",
            fullName: "Nombre Completo",
            mobileNumber: "Número de Móvil",
            nationalId: "ID Nacional",
            licensePlate: "Matrícula",
            save: "Guardar",
            emergencyBtn: "EMERGENCIA",
            emergencyTitle: "Guía de Contacto de Emergencia",
            emergencyInstruction: "¡Llame inmediatamente a su número de emergencia local!",
            emergencyInfoH3: "Su información",
            emergencyLocation: "Su ubicación:",
            emergencyName: "Nombre:",
            emergencyMobile: "Móvil:",
            emergencyCopy: "Copiar Info",
            emergencyCall: "Llamar al 112",
            appTitle: "Sistema de Enrutamiento Inteligente",
            language: "Idioma:",
            vehicleInfo: "Información del vehículo",
            vehicleType: "Tipo de vehículo:",
            motorcycle: "Motocicleta",
            car: "Coche",
            van: "Furgoneta",
            truck: "Camión",
            electricCar: "Coche eléctrico",
            fuelConsumption: "Consumo (L/100km):",
            fuelType: "Tipo de combustible:",
            electricity: "Electricidad",
            gasoline: "Gasolina",
            superGasoline: "Super Gasolina",
            diesel: "Diésel",
            cng: "GNC",
            tripInfo: "Información del viaje",
            origin: "Origen:",
            destination: "Destino:",
            findRoute: "Encontrar Ruta",
            assessRisk: "Evaluar Riesgo",
            safetyRec: "Recomendaciones de Seguridad",
            showWeather: "Mostrar el clima de la ruta",
            showTraffic: "Mostrar tráfico",
            printDirections: "Imprimir Direcciones",
            printableTitle: "Direcciones Imprimibles",
            tripSummary: "Resumen del Viaje",
            print: "Imprimir",
            close: "Cerrar",
            noRouteForPrinting: "Por favor, encuentre una ruta antes de imprimir las direcciones.",
            routeFinding: "Buscando ruta...",
            routeError: "No se pudo encontrar la ubicación. Por favor sea más específico.",
            routeSuccess: "Ruta encontrada:",
            distance: "Distancia:",
            duration: "Duración estimada:",
            hours: "horas",
            enterOriginDest: "Por favor, especifique el origen y el destino.",
            fuel: "Combustible est.:",
            fuelPrice: "Precio del combustible (por litro):",
            fuelCost: "Costo est. de combustible:",
            chargeCost: "Costo est. de carga:",
            eta: "HLL:",
            gasStations: "Gasolineras cercanas:",
            useMyLocation: "Usar mi ubicación",
            showElevation: "Perfil de elevación de ruta",
            elevationTitle: "Perfil de elevación",
            settings: "Ajustes",
            settingsTitle: "Ajustes",
            searchRadius: "Radio de búsqueda de PDI:",
            searchPOI: "Buscar PDI cercanos",
            poiSearchTitle: "Búsqueda de PDI cercanos",
            poiCategory: "Categoría:",
            poiSearching: "Procesando y buscando...",
            endSearch: "Finalizar búsqueda",
            poiFuel: "Gasolinera",
            poiEVCharging: "Estación de carga de VE",
            poiCarRepair: "Taller de coches",
            poiRestaurant: "Restaurante",
            poiHotel: "Hotel",
            poiTourism: "Atracción touristique",
            poiDotOffice: "Oficina del DOT",
            poiPolice: "Oficina de policía",
            poiHospital: "Hospital",
            poiAtm: "Cajero automático",
            poiParking: "Estacionamiento",
            poiPharmacy: "Farmacia",
            trackGps: "Start GPS Tracking",
            trackGpsStop: "Stop GPS Tracking"
        },
        ru: {
            name: "Русский",
            flag: "🇷🇺",
            myProfile: "Мой профиль",
            userInformation: "Информация о пользователе",
            fullName: "Полное имя",
            mobileNumber: "Номер мобильного",
            nationalId: "Национальный ID",
            licensePlate: "Номерной знак",
            save: "Сохранить",
            emergencyBtn: "СРОЧНО",
            emergencyTitle: "Руководство по экстренным контактам",
            emergencyInstruction: "Немедленно позвоните по местному номеру экстренной службы!",
            emergencyInfoH3: "Ваша информация",
            emergencyLocation: "Ваше местоположение:",
            emergencyName: "Имя:",
            emergencyMobile: "Мобильный:",
            emergencyCopy: "Копировать инфо",
            emergencyCall: "Позвонить 112",
            appTitle: "Интеллектуальная система маршрутизации",
            language: "Язык:",
            vehicleInfo: "Информация о транспортном средстве",
            vehicleType: "Тип транспортного средства:",
            motorcycle: "Мотоцикл",
            car: "Автомобиль",
            van: "Фургон",
            truck: "Грузовик",
            electricCar: "Электромобиль",
            fuelConsumption: "Расход топлива (л/100км):",
            fuelType: "Тип топлива:",
            electricity: "Электричество",
            gasoline: "Бензин",
            superGasoline: "Супер бензин",
            diesel: "Дизель",
            cng: "СПГ",
            tripInfo: "Информация о поездке",
            origin: "Пункт отправления:",
            destination: "Пункт назначения:",
            findRoute: "Найти маршрут",
            assessRisk: "Оценить риск маршрута",
            safetyRec: "Рекомендации по безопасности",
            showWeather: "Показать погоду на маршруте",
            showTraffic: "Показать пробки",
            printDirections: "Распечатать маршрут",
            printableTitle: "Маршрут для печати",
            tripSummary: "Сводка по поездке",
            print: "Печать",
            close: "Закрыть",
            noRouteForPrinting: "Пожалуйста, сначала найдите маршрут, прежде чем печатать.",
            routeFinding: "Поиск маршрута...",
            routeError: "Не удалось найти местоположение. Пожалуйста, будьте точнее.",
            routeSuccess: "Маршрут найден:",
            distance: "Расстояние:",
            duration: "Примерное время:",
            hours: "часы",
            enterOriginDest: "Пожалуйста, укажите пункт отправления и назначения.",
            fuel: "Прим. топливо:",
            fuelPrice: "Цена топлива (за литр):",
            fuelCost: "Прим. стоимость топлива:",
            chargeCost: "Прим. стоимость зарядки:",
            eta: "ПВП:",
            gasStations: "Ближайшие заправки:",
            useMyLocation: "Использовать мое местоположение",
            showElevation: "Профиль высот маршрута",
            elevationTitle: "Профиль высот",
            settings: "Настройки",
            settingsTitle: "Настройки",
            searchRadius: "Радиус поиска POI:",
            searchPOI: "Искать POI поблизости",
            poiSearchTitle: "Поиск POI поблизости",
            poiCategory: "Категория:",
            poiSearching: "Обработка и поиск...",
            endSearch: "Завершить поиск",
            poiFuel: "АЗС",
            poiEVCharging: "Зарядная станция для ЭМ",
            poiCarRepair: "Автосервис",
            poiRestaurant: "Ресторан",
            poiHotel: "Отель",
            poiTourism: "Туристическая достопримечательность",
            poiDotOffice: "Офис DOT",
            poiPolice: "Полицейский участок",
            poiHospital: "Больница",
            poiAtm: "Банкомат",
            poiParking: "Парковка",
            poiPharmacy: "Аптека",
            trackGps: "Start GPS Tracking",
            trackGpsStop: "Stop GPS Tracking",
            saveRoute: "Save Route",
            savedRoutesTitle: "Saved Routes",
            savedRoutesDefault: "Select a route to load",
            loadRoute: "Load Route",
            deleteRoute: "Delete Route",
            exportGpx: "Export as GPX",
            exportCsv: "Export as CSV"
        },
        fa: {
            name: "فارسی",
            flag: "🇮🇷",
            myProfile: "پروفایل من",
            userInformation: "اطلاعات کاربر",
            fullName: "نام و نام خانوادگی",
            mobileNumber: "شماره موبایل",
            nationalId: "کد ملی",
            licensePlate: "شماره پلاک",
            save: "ذخیره",
            emergencyBtn: "راهنمای اضطراری",
            emergencyTitle: "راهنمای تماس اضطراری",
            emergencyInstruction: "فوراً با شماره اضطراری محلی خود تماس بگیرید!",
            emergencyInfoH3: "اطلاعات شما",
            emergencyLocation: "موقعیت مکانی شما:",
            emergencyName: "نام:",
            emergencyMobile: "موبایل:",
            emergencyCopy: "کپی اطلاعات",
            emergencyCall: "تماس با ۱۱۵",
            appTitle: "سیستم مسیریابی هوشمند",
            language: "زبان:",
            vehicleInfo: "اطلاعات خودرو",
            vehicleType: "نوع خودرو:",
            motorcycle: "موتورسیکلت",
            car: "خودرو",
            van: "ون",
            truck: "کامیون",
            electricCar: "خودروی برقی",
            fuelConsumption: "مصرف سوخت (لیتر در ۱۰۰ کیلومتر):",
            fuelType: "نوع سوخت:",
            electricity: "الکتریسیته",
            gasoline: "بنزین",
            superGasoline: "بنزین سوپر",
            diesel: "گازوئیل",
            cng: "گاز طبیعی فشرده",
            tripInfo: "اطلاعات سفر",
            origin: "مبدا:",
            destination: "مقصد:",
            findRoute: "پیدا کردن مسیر",
            assessRisk: "ارزیابی ریسک مسیر",
            safetyRec: "توصیه‌های ایمنی",
            showWeather: "نمایش آب و هوای مسیر",
            showTraffic: "نمایش ترافیک",
            printDirections: "چاپ دستورالعمل‌ها",
            printableTitle: "دستورالعمل‌های قابل چاپ",
            tripSummary: "خلاصه سفر",
            print: "چاپ",
            close: "بستن",
            noRouteForPrinting: "لطفاً قبل از چاپ، ابتدا یک مسیر پیدا کنید.",
            routeFinding: "در حال یافتن مسیر...",
            routeError: "مکان یافت نشد. لطفاً دقیق‌تر باشید.",
            routeSuccess: "مسیر یافت شد:",
            distance: "مسافت:",
            duration: "مدت زمان تخمینی:",
            hours: "ساعت",
            enterOriginDest: "مبدا و مقصد سفر را مشخص کنید",
            fuel: "سوخت تخمینی:",
            fuelPrice: "قیمت سوخت (هر لیتر):",
            fuelCost: "هزینه تخمینی سوخت:",
            chargeCost: "هزینه تخمینی شارژ:",
            eta: "زمان رسیدن:",
            gasStations: "پمپ بنزین‌های نزدیک:",
            useMyLocation: "استفاده از مکان من",
            showElevation: "نمایه ارتفاعی مسیر",
            elevationTitle: "نمایه ارتفاعی",
            settings: "تنظیمات",
            settingsTitle: "تنظیمات",
            searchRadius: "شعاع جستجوی POI:",
            searchPOI: "جستجوی POI نزدیک",
            poiSearchTitle: "جستجوی POI نزدیک",
            poiCategory: "دسته بندی:",
            poiSearching: "در حال پردازش و یافتن...",
            endSearch: "پایان جستجو",
            poiFuel: "پمپ بنزین",
            poiEVCharging: "ایستگاه شارژ خودرو برقی",
            poiCarRepair: "تعمیرگاه خودرو",
            poiRestaurant: "رستوران",
            poiHotel: "هتل",
            poiTourism: "جاذبه توریستی",
            poiDotOffice: "اداره حمل و نقل",
            poiPolice: "اداره پلیس",
            poiHospital: "بیمارستان",
            poiAtm: "خودپرداز",
            poiParking: "پارکینگ",
            poiPharmacy: "داروخانه",
            trackGps: "شروع ردیابی GPS",
            trackGpsStop: "توقف ردیابی GPS",
            saveRoute: "ذخیره مسیر",
            savedRoutesTitle: "مسیرهای ذخیره شده",
            savedRoutesDefault: "یک مسیر برای بارگذاری انتخاب کنید",
            loadRoute: "بارگذاری مسیر",
            deleteRoute: "حذف مسیر",
            exportGpx: "خروجی GPX",
            exportCsv: "خروجی CSV",
            dynamic: {
                alert_assessRisk_noRoute: 'لطفاً برای ارزیابی ریسک ابتدا یک مسیر پیدا کنید.',
                risk_duration_extreme: "مدت زمان بسیار طولانی سفر (بیش از ۱۲ ساعت) خطر خستگی راننده را به میزان قابل توجهی افزایش می‌دهد.",
                risk_duration_long: "مدت زمان طولانی سفر (۸-۱۲ ساعت) خطر خستگی راننده را افزایش می‌دهد.",
                risk_duration_moderate: "مدت زمان متوسط سفر (۴-۸ ساعت) ممکن است منجر به کاهش تمرکز شود.",
                risk_distance_very_long: "مسافت بسیار طولانی (بیش از ۱۵۰۰ کیلومتر) احتمال شرایط جاده‌ای متنوع و غیرقابل پیش‌بینی را بالا می‌برد.",
                risk_distance_ev: "مسافت طولانی برای یک خودروی برقی ممکن است خطر اضطراب ناشی از شارژ و محدوده پیمایش را به همراه داشته باشد.",
                risk_weather_rain: 'آب و هوای نامساعد: بارش باران در مقصد گزارش شده است که خطر لغزندگی جاده‌ها را افزایش می‌دهد.',
                risk_weather_snow: 'آب و هوای خطرناک: بارش برف گزارش شده است که نشان‌دهنده شرایط رانندگی خطرناک زمستانی است.',
                risk_weather_visibility: 'آب و هوای نامساعد: دید کم به دلیل شرایط جوی (مانند مه) گزارش شده است.',
                risk_weather_freezing: 'آب و هوای خطرناک: دمای یخبندان گزارش شده است، خطر یخ‌زدگی در جاده‌ها وجود دارد.',
                risk_weather_high_temp: 'آب و هوای شدید: دمای بالا (بیش از ۳۵ درجه سانتی‌گراد) می‌تواند خطر داغ شدن بیش از حد خودرو و خستگی راننده را افزایش دهد.',
                risk_weather_unavailable: "اطلاعات آب و هوا در دسترس نیست، این موضوع عدم قطعیت را افزایش می‌دهد. برای ارزیابی بهتر از قابلیت آب و هوا استفاده کنید.",
                risk_vehicle_motorcycle: "سفر با موتورسیکلت: راکب بیشتر در معرض خطرات آب و هوایی و جاده‌ای قرار دارد.",
                risk_vehicle_truck: "وسیله نقلیه سنگین: کامیون‌ها ممکن است مسافت توقف طولانی‌تری داشته باشند و در شرایط نامساعد با چالش‌های کنترلی روبرو شوند.",
                risk_generic_remote: "احتمال روبرو شدن با مناطق دورافتاده با خدمات محدود (سوخت، تعمیرات).",
                risk_generic_road_work: "احتمال بیشتر برای مواجهه با عملیات راه‌سازی یا مناطق ساخت و ساز برنامه‌ریزی نشده.",
                risk_level_label: 'سطح کلی ریسک:',
                risk_level_low: 'پایین',
                risk_level_medium: 'متوسط',
                risk_level_high: 'بالا',
                risk_level_very_high: 'بسیار بالا',
                risk_no_risks: 'هیچ ریسک قابل توجهی بر اساس داده‌های موجود شناسایی نشد. با احتیاط رانندگی کنید.',
                risk_score_label: 'امتیاز ریسک هوش مصنوعی:',
                alert_safetyRec_noRoute: 'لطفاً برای دریافت توصیه‌های ایمنی ابتدا یک مسیر پیدا کنید.',
                safety_rec_fetching: '<div class="loader"></div> در حال دریافت آخرین اطلاعات ارتفاعی...',
                safety_rec_check_vehicle: "قبل از حرکت، فشار باد تایرها، سطح روغن و مایع خنک‌کننده را بررسی کنید.",
                safety_rec_plan_route: "مسیر خود را برنامه‌ریزی کرده و برنامه سفر خود را به کسی اطلاع دهید.",
                safety_rec_phone: "اطمینان حاصل کنید که تلفن شما کاملاً شارژ شده و یک شارژر فندکی در دسترس دارید.",
                safety_rec_emergency_kit: "یک کیت اضطراری (آب، خوراکی، کمک‌های اولیه، چراغ قوه) به همراه داشته باشید.",
                safety_rec_adjust_self: "آینه‌ها، صندلی و فرمان را برای راحتی و کنترل بهینه تنظیم کنید.",
                safety_rec_no_distractions: "از عوامل حواس‌پرتی مانند استفاده از تلفن همراه هنگام رانندگی خودداری کنید.",
                safety_rec_seatbelt: "همیشه کمربند ایمنی خود را ببندید.",
                safety_rec_breaks: 'این یک سفر {duration} ساعته است. برای جلوگیری از خستگی، حداقل {stops} استراحت کوتاه هر ۲-۳ ساعت برنامه‌ریزی کنید.',
                safety_rec_overnight: "برای این سفر طولانی، یک توقف شبانه را برای اطمینان از استراحت کافی در نظر بگیرید.",
                safety_rec_adverse_weather: "آب و هوای نامساعد در مقصد شما گزارش شده است. سرعت را کاهش داده و فاصله طولی خود را متناسب با آن افزایش دهید.",
                safety_rec_freezing: "در مورد یخ سیاه، به ویژه روی پل‌ها، روگذرها و مناطق سایه‌دار، بسیار محتاط باشید.",
                safety_rec_elevation: "این مسیر شامل تغییرات ارتفاعی قابل توجهی است. برای رانندگی در کوهستان آماده باشید، از جمله استفاده از دنده‌های سنگین در سراشیبی‌های تند برای جلوگیری از استفاده بیش از حد از ترمز.",
                safety_rec_motorcycle: "به عنوان یک موتورسوار، کلاه ایمنی و تجهیزات محافظ کامل بپوشید. نسبت به خطرات جاده و آب و هوای نامساعد هوشیار باشید.",
                alert_insights_noRoute: 'لطفاً برای تولید تحلیل ابتدا یک مسیر پیدا کنید.',
                insights_weather_unavailable: "اطلاعات آب و هوا در دسترس نیست. لطفاً ابتدا از ویژگی «نمایش آب و هوای مسیر» استفاده کنید.",
                insights_weather_main: 'مقصد در حال حاضر {description} با دمای {temp}°C را تجربه می‌کند.',
                insights_weather_wet: " شرایط خیس یا لغزنده را انتظار داشته باشید.",
                insights_weather_snow: " بارش برف در حال وقوع است؛ شرایط خطرناک زمستانی را انتظار داشته باشید.",
                insights_weather_high_temp: " دمای بالا ممکن است بر عملکرد خودرو و راحتی راننده تأثیر بگذارد.",
                insights_traffic_main: "الگوهای ترافیک بسیار متغیر هستند. در مناطق شهری، به ویژه در ساعات اوج، انتظار ترافیک سنگین داشته باشید.",
                insights_traffic_delayed: " مدت زمان تخمینی نشان می‌دهد که برخی تأخیرهای ترافیکی قبلاً در مسیر لحاظ شده است.",
                insights_traffic_light: " مدت زمان تخمینی نشان‌دهنده شرایط ترافیکی سبک در حال حاضر است.",
                insights_risk_main: 'ارزیابی کلی ریسک <strong>{level}</strong> است.',
                insights_risk_due_to: ' این به دلیل: {factors} است.',
                insights_risk_factor_fatigue_extreme: "مسافت و مدت زمان شدید، که خطر خستگی راننده را افزایش می‌دهد.",
                insights_risk_factor_fatigue_long: "مدت زمان طولانی، که می‌تواند منجر به خستگی راننده شود.",
                insights_risk_factor_weather: "شرایط نامساعد آب و هوایی.",
                insights_risk_factor_motorcycle: "خطرات ذاتی سفر با موتورسیکلت.",
                insights_safety_tip_check_vehicle: "اطمینان حاصل کنید که وسیله نقلیه شما قبل از حرکت به طور کامل بازرسی و سرویس شده است.",
                insights_safety_tip_breaks: "هر ۲-۳ ساعت یکبار استراحت‌های کوتاه مکرر برای کشش و تمرکز مجدد داشته باشید.",
                insights_safety_tip_alert: "نسبت به تغییرات محدودیت سرعت و شرایط جاده هوشیار باشید.",
                insights_safety_tip_overnight: "برای مقابله با خستگی راننده، حداقل یک توقف شبانه را برنامه‌ریزی کنید. بیش از ۱۰-۱۲ ساعت در روز رانندگی نکنید.",
                insights_safety_tip_adverse_weather: "به دلیل آب و هوای نامساعد، سرعت را کاهش داده و فاصله طولی را افزایش دهید.",
                insights_safety_tip_motorcycle: "همیشه کلاه ایمنی و تجهیزات محافظ مناسب بپوشید.",
                insights_title_weather: '<h3>🌦️ آب و هوا</h3>',
                insights_title_traffic: '<h3>🚦 تحلیل ترافیک</h3>',
                insights_title_risk: '<h3>🛡️ ارزیابی ریسک</h3>',
                insights_title_safety: '<h3>📋 نکات ایمنی</h3>',
                risk_night_driving: "بخش قابل توجهی از رانندگی در شب خواهد بود که خطر خستگی و کاهش دید را افزایش می‌دهد.",
                risk_segment_weather_rain: "آب و هوای نامساعد: بارش باران برای بخشی از مسیر شما پیش‌بینی می‌شود.",
                risk_segment_weather_snow: "آب و هوای خطرناک: بارش برف برای بخشی از مسیر شما پیش‌بینی می‌شود، انتظار شرایط خطرناک را داشته باشید.",
                risk_segment_weather_freezing: "آب و هوای خطرناک: دمای یخبندان در بخشی از مسیر شما انتظار می‌رود که خطر یخ‌زدگی را افزایش می‌دهد.",
                safety_rec_night_driving: "از آنجایی که در شب رانندگی خواهید کرد، از تمیز و سالم بودن چراغ‌های جلوی خود اطمینان حاصل کنید و استراحت‌های مکرر بیشتری داشته باشید.",
                safety_rec_segment_weather: "برای شرایط متغیر آب و هوایی آماده باشید؛ قبل از حرکت، پیش‌بینی‌ها را برای مناطق خاص در طول مسیر خود بررسی کنید.",
                continueOn: "ادامه دهید در {streetName}"
            }
        },
        ar: {
            name: "العربية",
            flag: "🇸🇦",
            myProfile: "ملفي الشخصي",
            userInformation: "معلومات المستخدم",
            fullName: "الاسم الكامل",
            mobileNumber: "رقم الجوال",
            nationalId: "الهوية الوطنية",
            licensePlate: "رقم لوحة الترخيص",
            save: "حفظ",
            emergencyBtn: "طوارئ",
            emergencyTitle: "دليل الاتصال في حالات الطوارئ",
            emergencyInstruction: "اتصل فورًا برقم الطوارئ المحلي!",
            emergencyInfoH3: "معلوماتك",
            emergencyLocation: "موقعك:",
            emergencyName: "الاسم:",
            emergencyMobile: "الجوال:",
            emergencyCopy: "نسخ المعلومات",
            emergencyCall: "اتصل بالرقم 112",
            appTitle: "نظام التوجيه الذكي",
            language: "لغة:",
            vehicleInfo: "معلومات السيارة",
            vehicleType: "نوع السيارة:",
            motorcycle: "دراجة نارية",
            car: "سيارة",
            van: "شاحنة صغيرة",
            truck: "شاحنة",
            electricCar: "سيارة كهربائية",
            fuelConsumption: "استهلاك الوقود (لتر/100 كم):",
            fuelType: "نوع الوقود:",
            electricity: "كهرباء",
            gasoline: "بنزين",
            superGasoline: "بنزين سوبر",
            diesel: "ديزل",
            cng: "غاز طبيعي مضغوط",
            tripInfo: "معلومات الرحلة",
            origin: "الأصل:",
            destination: "الوجهة:",
            findRoute: "ابحث عن طريق",
            assessRisk: "تقييم مخاطر الطريق",
            safetyRec: "توصيات السلامة",
            showWeather: "عرض طقس الطريق",
            showTraffic: "عرض حركة المرور",
            printDirections: "اطبع التوجيهات",
            printableTitle: "توجيهات قابلة للطباعة",
            tripSummary: "ملخص الرحلة",
            print: "طباعة",
            close: "إغلاق",
            noRouteForPrinting: "يرجى إيجاد طريق أولاً قبل طباعة التوجيهات.",
            routeFinding: "جاري البحث عن طريق...",
            routeError: "لم يتم العثور على الموقع. يرجى أن تكون أكثر تحديدًا.",
            routeSuccess: "تم العثور على الطريق:",
            distance: "مسافة:",
            duration: "المدة التقديرية:",
            hours: "ساعات",
            enterOriginDest: "يرجى تحديد الأصل والوجهة.",
            fuel: "الوقود المقدر:",
            fuelPrice: "سعر الوقود (لكل لتر):",
            fuelCost: "تكلفة الوقود المقدرة:",
            chargeCost: "تكلفة الشحن المقدرة:",
            eta: "الوقت المتوقع للوصول:",
            gasStations: "محطات الوقود القريبة:",
            useMyLocation: "استخدام موقعي",
            showElevation: "ملف ارتفاع الطريق",
            elevationTitle: "ملف الارتفاع",
            settings: "إعدادات",
            settingsTitle: "إعدادات",
            searchRadius: "نصف قطر البحث عن نقاط الاهتمام:",
            searchPOI: "ابحث عن نقاط الاهتمام القريبة",
            poiSearchTitle: "بحث عن نقاط الاهتمام القريبة",
            poiCategory: "فئة:",
            poiSearching: "جاري المعالجة والبحث...",
            endSearch: "إنهاء البحث",
            poiFuel: "محطة بنزين",
            poiEVCharging: "محطة شحن السيارات الكهربائية",
            poiCarRepair: "تصليح سيارات",
            poiRestaurant: "مطعم",
            poiHotel: "الفندق",
            poiTourism: "منطقة جذب سياحي",
            poiDotOffice: "مكتب النقل",
            poiPolice: "مركز شرطة",
            poiHospital: "مستشفى",
            poiAtm: "صراف آلي",
            poiParking: "موقف سيارات",
            poiPharmacy: "صيدلية",
            trackGps: "Start GPS Tracking",
            trackGpsStop: "Stop GPS Tracking",
            saveRoute: "Save Route",
            savedRoutesTitle: "Saved Routes",
            savedRoutesDefault: "Select a route to load",
            loadRoute: "Load Route",
            deleteRoute: "Delete Route",
            exportGpx: "Export as GPX",
            exportCsv: "Export as CSV"
        },
        he: {
            name: "עברית",
            flag: "🇮🇱",
            myProfile: "הפרופיל שלי",
            userInformation: "פרטי משתמש",
            fullName: "שם מלא",
            mobileNumber: "מספר נייד",
            nationalId: "מספר זהות",
            licensePlate: "מספר רישוי",
            save: "שמור",
            emergencyBtn: "חירום",
            emergencyTitle: "מדריך יצירת קשר בחירום",
            emergencyInstruction: "התקשר מיד למספר החירום המקומי שלך!",
            emergencyInfoH3: "המידע שלך",
            emergencyLocation: "המיקום שלך:",
            emergencyName: "שם:",
            emergencyMobile: "נייד:",
            emergencyCopy: "העתק מידע",
            emergencyCall: "התקשר 100",
            appTitle: "מערכת ניתוב חכמה",
            language: "שפה:",
            vehicleInfo: "מידע על הרכב",
            vehicleType: "סוג הרכב:",
            motorcycle: "אופנוע",
            car: "מכונית",
            van: "טנדר",
            truck: "משאית",
            electricCar: "רכב חשמלי",
            fuelConsumption: "צריכת דלק (ליטר/100 ק\"מ):",
            fuelType: "סוג דלק:",
            electricity: "חשמל",
            gasoline: "בנזין",
            superGasoline: "בנזין סופר",
            diesel: "דיזל",
            cng: "גז טבעי דחוס",
            tripInfo: "מידע על הנסיעה",
            origin: "מוצא:",
            destination: "יעד:",
            findRoute: "מצא מסלول",
            assessRisk: "הערכת סיכוני מסלول",
            safetyRec: "המלצות בטיחות",
            showWeather: "הצג מזג אוויר במסלול",
            showTraffic: "הצג תנועה",
            printDirections: "הדפס הוראות",
            printableTitle: "הוראות להדפסה",
            tripSummary: "סיכום נסיעה",
            print: "הדפס",
            close: "סגור",
            noRouteForPrinting: "אנא מצא מסלول לפני הדפסת ההוראות.",
            routeFinding: "מוצא מסלול...",
            routeError: "לא ניתן למצוא מיקום. אנא נסה להיות יותר ספציפי.",
            routeSuccess: "מסלול נמצא:",
            distance: "מרחק:",
            duration: "משך זמן משוער:",
            hours: "שעות",
            enterOriginDest: "אנא ציין את המוצא והיעד.",
            fuel: "דלק משוער:",
            fuelPrice: "מחיר דלק (לליטר):",
            fuelCost: "עלות דלק משוערת:",
            chargeCost: "עלות טעינה משוערת:",
            eta: "זמן הגעה משוער:",
            gasStations: "תחנות דלק קרובות:",
            useMyLocation: "השתמש במיקום שלי",
            showElevation: "פרופיל גבהים של המסלול",
            elevationTitle: "פרופיל גבהים",
            settings: "הגדרות",
            settingsTitle: "הגדרות",
            searchRadius: "רדיוס חיפוש POI:",
            searchPOI: "חפש POI קרוב",
            poiSearchTitle: "חיפוש POI קרוב",
            poiCategory: "קטגוריה:",
            poiSearching: "מעבד ומוצא...",
            endSearch: "סיים חיפוש",
            poiFuel: "תחנת דלק",
            poiEVCharging: "עמדת טעינה לרכב חשמלי",
            poiCarRepair: "מוסך",
            poiRestaurant: "מסעדה",
            poiHotel: "מלון",
            poiTourism: "אטרקציה תיירותית",
            poiDotOffice: "משרד התחבורה",
            poiPolice: "תחנת משטרה",
            poiHospital: "בית חולים",
            poiAtm: "כספומט",
            poiParking: "חניה",
            poiPharmacy: "בית מרקחת",
            trackGps: "Start GPS Tracking",
            trackGpsStop: "Stop GPS Tracking",
            saveRoute: "Save Route",
            savedRoutesTitle: "Saved Routes",
            savedRoutesDefault: "Select a route to load",
            loadRoute: "Load Route",
            deleteRoute: "Delete Route",
            exportGpx: "Export as GPX",
            exportCsv: "Export as CSV"
        }
    };

    // Fallback for dynamic content in languages other than English and Farsi
    ['fr', 'es', 'ru', 'ar', 'he'].forEach(lang => {
        if (translations[lang]) {
            translations[lang].dynamic = { ...translations.en.dynamic };
        }
    });
    // Add specific translations for the new key
    translations.fr.dynamic.continueOn = "Continuer sur {streetName}";
    translations.es.dynamic.continueOn = "Continuar en {streetName}";
    translations.ru.dynamic.continueOn = "Продолжайте движение по {streetName}";
    translations.fa.dynamic.continueOn = "ادامه دهید در {streetName}";
    translations.ar.dynamic.continueOn = "استمر في {streetName}";
    translations.he.dynamic.continueOn = "המשך על {streetName}";

    const langSelector = document.getElementById('language');
    const findRouteBtn = document.getElementById('find-route');
    const originInput = document.getElementById('origin');
    const destinationInput = document.getElementById('destination');
    const routeInfoDiv = document.getElementById('route-info');

    let routeLayer = null;
    let poiLayer = null;
    let originMarker = null;
    let destinationMarker = null;
    let originCoords = null;
    let destCoords = null;
    let isSettingOrigin = true;
    let primaryRoute = null;
    let routeInstructions = null;
    let weatherData = null;
    let segmentedWeatherData = [];
    let routeElevationData = null;
    let weatherMarkerLayer = null;
    let searchRadius = localStorage.getItem('searchRadius') || 7; // Default to 7km
    let poiSearchController = null;
    let gpsWatchId = null;
    let userLocationMarker = null;
    let livePrices = {
        gasoline: null,
        premium: null,
        diesel: null,
        electricity: 0.1268 // Average US price in USD per kWh, from EIA
    };

    // --- Icon definitions ---
    const greenIcon = new L.Icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
        iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41]
    });

    const poiIcons = {
        fuel: '⛽',
        ev_charging_station: '⚡️',
        car_repair: '🔧',
        restaurant: '🍔',
        hotel: '🏨',
        tourism: '🏛️',
        dot_office: '🏢',
        police: '🚓',
        hospital: '🏥',
        atm: '🏧',
        parking: '🅿️',
        pharmacy: '⚕️'
    };

    const redIcon = new L.Icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
        iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41]
    });

    const userLocationIcon = L.divIcon({
        html: `<div style="background-color: red; width: 20px; height: 20px; border: 2px solid black;"></div>`,
        className: 'user-location-diagnostic-icon',
        iconSize: [24, 24],
        iconAnchor: [12, 12]
    });


    function updateLanguage(lang) {
        const rtlLangs = ['fa', 'ar', 'he'];
        if (rtlLangs.includes(lang)) {
            document.body.setAttribute('dir', 'rtl');
        } else {
            document.body.setAttribute('dir', 'ltr');
        }

        document.querySelectorAll('[data-lang]').forEach(element => {
            const key = element.getAttribute('data-lang');
            if (translations[lang] && translations[lang][key]) {
                const translatedText = translations[lang][key];
                if (element.tagName === 'OPTION' && element.parentElement.id === 'poi-category') {
                    const icon = poiIcons[element.value] || '';
                    element.textContent = `${icon} ${translatedText}`;
                } else if (element.tagName === 'OPTION' || element.tagName === 'BUTTON' || element.tagName === 'H1' || element.tagName === 'H2' || element.tagName === 'LABEL' || element.tagName === 'SPAN') {
                   element.textContent = translatedText;
                }
            }
        });
    }

    langSelector.addEventListener('change', (e) => {
        updateLanguage(e.target.value);
    });

    // --- Event Listeners ---
    findRouteBtn.addEventListener('click', findRoute);
    document.getElementById('profile-btn').addEventListener('click', () => {
        document.getElementById('profile-modal').style.display = 'block';
    });
    document.getElementById('save-profile-btn').addEventListener('click', saveProfile);
    document.getElementById('assess-risk').addEventListener('click', assessRisk);
    document.getElementById('safety-recommendations').addEventListener('click', showSafetyRecommendations);
    document.getElementById('show-weather').addEventListener('click', showRouteWeather);
    document.getElementById('use-location-btn').addEventListener('click', useCurrentLocation);
    document.getElementById('show-elevation').addEventListener('click', showElevationProfile);
    document.getElementById('search-poi').addEventListener('click', searchNearbyPOI);
    document.getElementById('cancel-poi-search').addEventListener('click', () => {
        if (poiSearchController) {
            poiSearchController.abort();
        }
    });
    document.getElementById('show-traffic-btn').addEventListener('click', toggleTraffic);
    document.getElementById('route-insights-btn').addEventListener('click', showRouteInsights);
    document.getElementById('print-directions-btn').addEventListener('click', showPrintableDirections);
    document.getElementById('emergency-btn').addEventListener('click', showEmergencyModal);
    document.getElementById('copy-emergency-info-btn').addEventListener('click', copyEmergencyInfo);
    document.getElementById('track-gps-btn').addEventListener('click', toggleGpsTracking);
    document.getElementById('save-route-btn').addEventListener('click', saveRoute);
    document.getElementById('load-route-btn').addEventListener('click', loadSelectedRoute);
    document.getElementById('delete-route-btn').addEventListener('click', deleteSelectedRoute);
    document.getElementById('export-gpx-btn').addEventListener('click', exportGPX);
    document.getElementById('export-xlsx-btn').addEventListener('click', exportToXLSX);


    function showEmergencyModal() {
        const modal = document.getElementById('emergency-modal');
        const coordsSpan = document.getElementById('emergency-location-coords');
        const nameSpan = document.getElementById('emergency-user-name');
        const mobileSpan = document.getElementById('emergency-user-mobile');

        // 1. Get user profile data
        const profileData = JSON.parse(localStorage.getItem('userProfile')) || {};
        nameSpan.textContent = profileData.name || 'Not set in profile';
        mobileSpan.textContent = profileData.mobile || 'Not set in profile';

        // 2. Get location
        if (navigator.geolocation) {
            coordsSpan.textContent = 'Getting location...';
            modal.style.display = 'block'; // Show modal immediately

            navigator.geolocation.getCurrentPosition(position => {
                const { latitude, longitude } = position.coords;
                coordsSpan.textContent = `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
            }, error => {
                coordsSpan.textContent = `Error: ${error.message}`;
            }, {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            });
        } else {
            coordsSpan.textContent = 'Geolocation not supported by this browser.';
            modal.style.display = 'block';
        }
    }

    function copyEmergencyInfo() {
        const lang = langSelector.value;
        const T = translations[lang];
        const location = document.getElementById('emergency-location-coords').textContent;
        const name = document.getElementById('emergency-user-name').textContent;
        const mobile = document.getElementById('emergency-user-mobile').textContent;
        const copyButton = document.getElementById('copy-emergency-info-btn');

        const textToCopy = `Emergency! My location is: ${location}. Name: ${name}, Mobile: ${mobile}.`;

        navigator.clipboard.writeText(textToCopy).then(() => {
            const originalText = copyButton.textContent;
            copyButton.textContent = 'Copied!';
            setTimeout(() => {
                copyButton.textContent = originalText;
                 // Re-translate button after timeout
                updateLanguage(lang);
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy text: ', err);
            alert('Failed to copy information.');
        });
    }

    async function fetchLivePrices() {
        const statusDiv = document.getElementById('price-status');
        const findRouteBtn = document.getElementById('find-route');

        statusDiv.textContent = 'Fetching live fuel prices...';
        findRouteBtn.disabled = true;

        try {
            // NOTE: Using a public CORS proxy for demonstration. A dedicated backend is better for production.
            const proxyUrl = 'https://api.allorigins.win/raw?url=';
            const targetUrl = 'https://www.eia.gov/dnav/pet/PET_PRI_GND_DCUS_NUS_W.htm';

            const response = await fetch(proxyUrl + encodeURIComponent(targetUrl));
            if (!response.ok) throw new Error(`Failed to fetch EIA data, status: ${response.status}`);

            const text = await response.text();

            const parser = new DOMParser();
            const doc = parser.parseFromString(text, 'text/html');

            const dataRows = Array.from(doc.querySelectorAll('.DataRow, .DataRow:not([class*=" "])')); // Select rows

            const priceMap = {
                'Regular': 'gasoline',
                'Premium': 'premium',
                'Diesel': 'diesel'
            };

            let pricesFound = 0;
            for (const key in priceMap) {
                const row = dataRows.find(r => r.querySelector('.DataStub')?.textContent.trim().startsWith(key));
                if (row) {
                    const valueCells = row.querySelectorAll('.DataB');
                    if (valueCells.length > 0) {
                        const latestPrice = parseFloat(valueCells[valueCells.length - 1].textContent);
                        if (!isNaN(latestPrice)) {
                            livePrices[priceMap[key]] = latestPrice / 3.785; // Convert from gallon to liter
                            pricesFound++;
                        }
                    }
                }
            }

            if (pricesFound < 3) {
                 throw new Error('Could not parse all fuel prices from EIA page.');
            }

            statusDiv.textContent = `Live prices (per L): Gas $${livePrices.gasoline.toFixed(2)}, Diesel $${livePrices.diesel.toFixed(2)}`;

        } catch (error) {
            console.error('Error fetching or parsing fuel prices:', error);
            statusDiv.textContent = 'Error fetching prices. Using defaults.';
            livePrices.gasoline = 0.92; // ~ $3.50/gal
            livePrices.premium = 1.05; // ~ $4.00/gal
            livePrices.diesel = 1.10; // ~ $4.20/gal
        } finally {
            findRouteBtn.disabled = false;
        }
    }

    // This logic has been removed as it was based on a misunderstanding of the requirements.

    async function findRoute() {
        const lang = langSelector.value;
        const originQuery = originInput.value;
        const destinationQuery = destinationInput.value;
        const weatherInfoDiv = document.getElementById('weather-info');

        if (!originQuery || !destinationQuery) {
            routeInfoDiv.textContent = translations[lang].enterOriginDest;
            return;
        }

        routeInfoDiv.textContent = translations[lang].routeFinding;
        weatherInfoDiv.innerHTML = '';
        primaryRoute = null;
        weatherData = null;
        segmentedWeatherData = []; // Reset segmented weather data
        routeElevationData = null; // Reset elevation data

        // 1. Geocoding
        try {
            if (!originCoords) {
                originCoords = await geocode(originQuery);
            }
            if (!destCoords) {
                destCoords = await geocode(destinationQuery);
            }

            if (!originCoords || !destCoords) {
                routeInfoDiv.textContent = translations[lang].routeError;
                return;
            }
        } catch (error) {
            console.error('Geocoding error:', error);
            routeInfoDiv.textContent = 'Error finding location. Please check the address and try again.';
            return;
        }

        // 2. Route Finding
        try {
            const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${originCoords.lon},${originCoords.lat};${destCoords.lon},${destCoords.lat}?overview=full&geometries=geojson&steps=true&alternatives=true`;
            const response = await fetch(osrmUrl);
            if (!response.ok) {
                throw new Error(`OSRM API responded with status ${response.status}`);
            }
            const data = await response.json();

            if (data.code !== 'Ok' || !data.routes || data.routes.length === 0) {
                routeInfoDiv.innerHTML = `Could not find a route. The routing service returned: ${data.message || 'No routes found.'}`;
                return;
            }

            // Clear previous layers and draw new route
            if (routeLayer) { map.removeLayer(routeLayer); }
            if (poiLayer) { map.removeLayer(poiLayer); }
            if (weatherMarkerLayer) { map.removeLayer(weatherMarkerLayer); }
            document.getElementById('weather-info').style.display = 'none';

            // This group will hold all route layers for easy removal.
            routeLayer = L.layerGroup().addTo(map);
            primaryRoute = data.routes[0];
            routeInstructions = primaryRoute.legs[0].steps; // Store turn-by-turn instructions

            const primaryRouteLine = L.geoJSON(primaryRoute.geometry, {
                style: { color: '#4a90e2', weight: 7, opacity: 0.9 }
            }).addTo(routeLayer);

            data.routes.slice(1).forEach(altRoute => {
                const altLine = L.geoJSON(altRoute.geometry, { style: { color: 'grey', weight: 5, opacity: 0.7, dashArray: '10, 10' } }).addTo(routeLayer);
                altLine.on('mouseover', function (e) { L.popup().setLatLng(e.latlng).setContent(`Alt route: ${(altRoute.distance / 1000).toFixed(1)} km, ${(altRoute.duration / 3600).toFixed(1)} hrs`).openOn(map); });
                altLine.on('mouseout', function () { map.closePopup(); });
            });

            map.fitBounds(primaryRouteLine.getBounds());

            const distanceInKm = (primaryRoute.distance / 1000).toFixed(1);
            const durationInSeconds = primaryRoute.duration;
            const durationInHours = (durationInSeconds / 3600).toFixed(1);

            const etaString = getEta(durationInSeconds, lang);
            const fuelInfo = getFuelInfo(distanceInKm, lang);

            let routeInfoHTML = `<strong>${translations[lang].routeSuccess}</strong><br>
                🗺️ ${translations[lang].distance} ${distanceInKm} km<br>
                ⏱️ ${translations[lang].duration} ${durationInHours} ${translations[lang].hours}<br>
                📅 ${translations[lang].eta} ${etaString}`;

            if (fuelInfo.fuelAmount) {
                routeInfoHTML += `<br>⛽ ${translations[lang].fuel} ${fuelInfo.fuelAmount}`;
            }
            if (fuelInfo.fuelCost) {
                const costLabel = fuelInfo.fuelAmount.includes('kWh') ? translations[lang].chargeCost : translations[lang].fuelCost;
                routeInfoHTML += `<br>💰 ${costLabel} ${fuelInfo.fuelCost}`;
            }

            if (data.routes.length > 1) {
                routeInfoHTML += `<br><em>${data.routes.length - 1} alternative route(s) found.</em>`;
            }
            routeInfoDiv.style.display = 'block';
            routeInfoDiv.innerHTML = routeInfoHTML;

            // Log route for CSV export
            const routeLog = {
                date: new Date().toLocaleString(),
                origin: originQuery,
                destination: destinationQuery,
                distance: `${distanceInKm} km`,
                duration: `${durationInHours} hours`,
                eta: etaString,
                fuel: fuelInfo.fuelAmount || 'N/A',
                cost: fuelInfo.fuelCost || 'N/A'
            };
            const routeHistory = JSON.parse(localStorage.getItem('routeHistory')) || [];
            routeHistory.push(routeLog);
            localStorage.setItem('routeHistory', JSON.stringify(routeHistory));


            // Fetch weather for destination (quick view) and segmented weather for analysis (in background)
            getWeather(destCoords, weatherInfoDiv);
            getSegmentedWeatherData(primaryRoute.geometry.coordinates, primaryRoute.distance);

        } catch (error) {
            console.error("Detailed Find Route Error:", error);
            routeInfoDiv.textContent = 'Route calculation failed. The routing service may be temporarily unavailable.';
        }
    }

    function getEta(durationSeconds, lang) {
        const now = new Date();
        const arrival = new Date(now.getTime() + durationSeconds * 1000);
        // Use a specific locale for formatting consistency if needed, e.g., 'en-GB'
        const timeString = arrival.toLocaleTimeString(navigator.language, { hour: '2-digit', minute: '2-digit' });
        return timeString;
    }

    function getFuelInfo(distance, lang) {
        const fuelType = document.getElementById('profile-fuel-type').value;

        // If fuel type is electricity, ALWAYS do the electric calculation.
        if (fuelType === 'electricity') {
            const KWH_PER_100KM = 15; // Standard average consumption for an EV
            const totalKwh = (distance / 100) * KWH_PER_100KM;
            const totalCost = totalKwh * livePrices.electricity;
            return {
                fuelAmount: `⚡ ${totalKwh.toFixed(1)} kWh`, // Using a lightning bolt icon for kWh
                fuelCost: totalCost > 0 ? '$' + totalCost.toFixed(2) : null
            };
        }

        // Otherwise, do the liquid fuel calculation.
        const fuelConsumptionSelect = document.getElementById('profile-fuel-consumption');
        const consumptionRange = fuelConsumptionSelect.value.split('-');
        const avgConsumption = (parseInt(consumptionRange[0]) + parseInt(consumptionRange[1])) / 2;
        const totalFuel = (distance / 100) * avgConsumption;

        let pricePerLiter = 0;
        if (fuelType === 'gasoline') {
            pricePerLiter = livePrices.gasoline;
        } else if (fuelType === 'super-gasoline') {
            pricePerLiter = livePrices.premium;
        } else if (fuelType === 'diesel') {
            pricePerLiter = livePrices.diesel;
        }

        if (!pricePerLiter) { // Price not available for CNG or if fetch failed
             return { fuelAmount: `${totalFuel.toFixed(1)} liters`, fuelCost: null };
        }

        const totalCost = totalFuel * pricePerLiter;

        return {
            fuelAmount: `${totalFuel.toFixed(1)} liters`,
            fuelCost: totalCost > 0 ? '$' + totalCost.toFixed(2) : null
        };
    }

    async function assessRisk() {
        const lang = langSelector.value;
        const T = translations[lang].dynamic;
        const riskModal = document.getElementById('risk-assessment-modal');
        const riskContent = document.getElementById('risk-assessment-content');

        if (!primaryRoute) {
            alert(T.alert_assessRisk_noRoute);
            return;
        }

        const distance = primaryRoute.distance / 1000; // in km
        const duration = primaryRoute.duration / 3600; // in hours
        const vehicleType = document.getElementById('profile-vehicle-type').value;

        // --- AI Scoring Model ---
        const riskFactors = new Map();
        let totalScore = 0;
        const riskWeights = {
            duration_extreme: { score: 25, label: T.risk_duration_extreme },
            duration_long: { score: 15, label: T.risk_duration_long },
            duration_moderate: { score: 5, label: T.risk_duration_moderate },
            distance_very_long: { score: 15, label: T.risk_distance_very_long },
            distance_ev: { score: 10, label: T.risk_distance_ev },
            weather_snow: { score: 30, label: T.risk_weather_snow },
            weather_freezing: { score: 25, label: T.risk_weather_freezing },
            weather_rain: { score: 15, label: T.risk_weather_rain },
            weather_visibility: { score: 10, label: T.risk_weather_visibility },
            weather_high_temp: { score: 15, label: T.risk_weather_high_temp },
            weather_unavailable: { score: 10, label: T.risk_weather_unavailable },
            vehicle_motorcycle: { score: 20, label: T.risk_vehicle_motorcycle },
            vehicle_truck: { score: 10, label: T.risk_vehicle_truck },
            generic_remote: { score: 5, label: T.risk_generic_remote },
            generic_road_work: { score: 5, label: T.risk_generic_road_work },
            night_driving: { score: 15, label: T.risk_night_driving },
            segment_weather_snow: { score: 25, label: T.risk_segment_weather_snow },
            segment_weather_rain: { score: 15, label: T.risk_segment_weather_rain },
            segment_weather_freezing: { score: 20, label: T.risk_segment_weather_freezing },
        };

        const addRisk = (key) => {
            if (riskWeights[key] && !riskFactors.has(key)) {
                riskFactors.set(key, riskWeights[key]);
                totalScore += riskWeights[key].score;
            }
        };

        // --- Risk Identification ---
        if (duration > 12) addRisk('duration_extreme');
        else if (duration > 8) addRisk('duration_long');
        else if (duration > 4) addRisk('duration_moderate');

        if (distance > 1500) addRisk('distance_very_long');
        if (distance > 800 && vehicleType === 'electric-car') addRisk('distance_ev');
        if (vehicleType === 'motorcycle') addRisk('vehicle_motorcycle');
        if (vehicleType === 'truck') addRisk('vehicle_truck');
        if (distance > 500) {
             addRisk('generic_remote');
             addRisk('generic_road_work');
        }

        const now = new Date();
        const arrival = new Date(now.getTime() + primaryRoute.duration * 1000);
        if (arrival.getHours() < 6 || arrival.getHours() > 22 || (arrival.getDate() !== now.getDate())) {
            addRisk('night_driving');
        }

        if (segmentedWeatherData.length > 0) {
            for (const segment of segmentedWeatherData) {
                const weatherId = segment.weather[0].id;
                const temp = segment.main.temp;
                if (weatherId >= 600 && weatherId < 700) addRisk('segment_weather_snow');
                if (weatherId < 600) addRisk('segment_weather_rain');
                if (temp < 2) addRisk('segment_weather_freezing');
            }
        } else if (weatherData && weatherData.weather) {
            const weatherId = weatherData.weather[0].id;
            const temp = weatherData.main.temp;
            if (weatherId < 600) addRisk('weather_rain');
            if (weatherId >= 600 && weatherId < 700) addRisk('weather_snow');
            if (weatherId >= 700 && weatherId < 800) addRisk('weather_visibility');
            if (temp < 0) addRisk('weather_freezing');
            if (temp > 35) addRisk('weather_high_temp');
        } else {
            addRisk('weather_unavailable');
        }

        // --- Final Score and Level Calculation ---
        const finalScore = Math.min(totalScore, 100); // Cap score at 100

        let riskLevelKey = 'risk_level_low';
        let riskLevelClass = 'risk-low';
        if (finalScore >= 75) {
            riskLevelKey = 'risk_level_very_high';
            riskLevelClass = 'risk-very-high';
        } else if (finalScore >= 50) {
            riskLevelKey = 'risk_level_high';
            riskLevelClass = 'risk-high';
        } else if (finalScore >= 25) {
            riskLevelKey = 'risk_level_medium';
            riskLevelClass = 'risk-medium';
        }
        const riskLevelText = T[riskLevelKey];

        // --- Generate HTML Output ---
        let riskHtml = `<div class="risk-score-container">
                          <h3>${T.risk_score_label} <span class="${riskLevelClass}">${finalScore} / 100</span></h3>
                        </div>
                        <hr>`;

        if (riskFactors.size === 0) {
            riskHtml += `<h3>${T.risk_level_label} <span class="risk-low">${T.risk_level_low}</span></h3><ul><li>${T.risk_no_risks}</li></ul>`;
        } else {
            const riskListHtml = '<ul>' + Array.from(riskFactors.values()).map(risk => `<li>⚠️ ${risk.label} (+${risk.score} pts)</li>`).join('') + '</ul>';
            riskHtml += `<h3>${T.risk_level_label} <span class="${riskLevelClass}">${riskLevelText}</span></h3>${riskListHtml}`;
        }

        riskContent.innerHTML = riskHtml;
        riskModal.style.display = 'block';
    }

    async function showSafetyRecommendations() {
        const lang = langSelector.value;
        const T = translations[lang].dynamic;
        const safetyModal = document.getElementById('safety-recommendations-modal');
        const safetyContent = document.getElementById('safety-recommendations-content');

        if (!primaryRoute) {
            alert(T.alert_safetyRec_noRoute);
            return;
        }

        safetyContent.innerHTML = T.safety_rec_fetching;
        safetyModal.style.display = 'block';

        if (!routeElevationData) {
            try {
                const coords = primaryRoute.geometry.coordinates;
                const step = Math.max(1, Math.ceil(coords.length / 400));
                const locations = [];
                for (let i = 0; i < coords.length; i += step) {
                    locations.push({ "latitude": coords[i][1], "longitude": coords[i][0] });
                }
                const url = 'https://api.open-elevation.com/api/v1/lookup';
                const response = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ "locations": locations })
                });
                if (!response.ok) throw new Error(`API responded with status ${response.status}`);
                const data = await response.json();
                if (data.results && data.results.length > 0) {
                    routeElevationData = data.results.map(result => result.elevation);
                } else {
                    throw new Error("No elevation data in response.");
                }
            } catch (error) {
                console.error("Error fetching elevation data for recommendations:", error);
                routeElevationData = null;
            }
        }

        const duration = primaryRoute.duration / 3600;
        const vehicleType = document.getElementById('profile-vehicle-type').value;
        const tips = new Set([ // Use a Set to avoid duplicates
            T.safety_rec_check_vehicle,
            T.safety_rec_plan_route,
            T.safety_rec_phone,
            T.safety_rec_emergency_kit,
            T.safety_rec_adjust_self,
            T.safety_rec_no_distractions,
            T.safety_rec_seatbelt
        ]);

        // --- Basic, data-driven tips ---
        const recommendedStops = Math.floor(duration / 2.5);
        if (recommendedStops > 0) {
            tips.add(T.safety_rec_breaks.replace('{duration}', duration.toFixed(1)).replace('{stops}', recommendedStops));
        }
        if (duration > 8) {
            tips.add(T.safety_rec_overnight);
        }
        if (vehicleType === 'motorcycle') {
            tips.add(T.safety_rec_motorcycle);
        }

        // --- Advanced, Intelligent Tips ---

        // 1. Time-based analysis (Night Driving)
        const now = new Date();
        const arrival = new Date(now.getTime() + primaryRoute.duration * 1000);
        if (arrival.getHours() < 6 || arrival.getHours() > 22 || (arrival.getDate() !== now.getDate())) {
            tips.add(T.safety_rec_night_driving);
        }

        // 2. Segmented Weather Analysis
        if (segmentedWeatherData.length > 0) {
            tips.add(T.safety_rec_segment_weather);
        } else if (weatherData && weatherData.weather) {
            const weatherId = weatherData.weather[0].id;
            if (weatherId < 700) tips.add(T.safety_rec_adverse_weather);
            if (weatherData.main.temp < 2) tips.add(T.safety_rec_freezing);
        }

        // 3. Elevation-based tips
        if (routeElevationData) {
            const elevationChange = Math.max(...routeElevationData) - Math.min(...routeElevationData);
            if (elevationChange > 1000) {
                tips.add(T.safety_rec_elevation);
            }
        }

        const tipsHtml = '<ul>' + Array.from(tips).slice(0, 10).map(tip => `<li>✅ ${tip}</li>`).join('') + '</ul>';

        safetyContent.innerHTML = tipsHtml;
        safetyModal.style.display = 'block';
    }

    async function getSegmentedWeatherData(coordinates, totalDistance) {
        // No need to fetch segmented weather for short routes
        if (totalDistance < 150 * 1000) { // 150 km
            segmentedWeatherData = [];
            return;
        }

        const points = [];
        const segmentCount = Math.min(5, Math.floor(totalDistance / (200 * 1000))); // Max 5 segments, one every 200km

        if (segmentCount <= 1) { // If route is between 150km and 400km, just check start, middle, end
            points.push({ lat: coordinates[0][1], lon: coordinates[0][0] });
            const midIndex = Math.floor(coordinates.length / 2);
            points.push({ lat: coordinates[midIndex][1], lon: coordinates[midIndex][0] });
            points.push({ lat: coordinates[coordinates.length - 1][1], lon: coordinates[coordinates.length - 1][0] });
        } else {
            for (let i = 0; i <= segmentCount; i++) {
                const index = Math.floor((i / segmentCount) * (coordinates.length - 1));
                points.push({ lat: coordinates[index][1], lon: coordinates[index][0] });
            }
        }

        try {
            const weatherPromises = points.map(point => getWeather(point, null));
            const results = await Promise.all(weatherPromises);
            segmentedWeatherData = results.filter(data => data !== null);
            console.log('Fetched segmented weather data:', segmentedWeatherData);
        } catch (error) {
            console.error("Error fetching segmented weather data:", error);
            segmentedWeatherData = [];
        }
    }

    async function getWeather(coords, element) {
        const apiKey = 'dcf596e00644354dcf5dd830ff194cad'; // Replace with your key

        if (!apiKey || apiKey.includes('YOUR_KEY')) {
            const errorMsg = 'Weather feature requires a personal API key from OpenWeatherMap.';
            if (element) element.innerHTML = errorMsg;
            if (!sessionStorage.getItem('weatherApiKeyAlertShown')) {
                alert(errorMsg + ' Please add your key to script.js.');
                sessionStorage.setItem('weatherApiKeyAlertShown', 'true');
            }
            return null; // Return null if no key
        }

        const url = `https://api.openweathermap.org/data/2.5/weather?lat=${coords.lat}&lon=${coords.lon}&appid=${apiKey}&units=metric`;
        try {
            const response = await fetch(url);
            const data = await response.json();
            if (data.cod !== 200) {
                console.error(`Weather API error for ${coords.lat},${coords.lon}:`, data.message);
                return null;
            }

            // If this is the destination weather, update the global weatherData
            if (element) {
                weatherData = data;
                const weatherHTML = `<strong>Weather at Destination:</strong><br>${data.main.temp.toFixed(1)}°C, ${data.weather[0].description} <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}.png" alt="w" style="vertical-align: middle; height: 30px;">`;
                element.innerHTML = weatherHTML;
            }
            return data;
        } catch (error) {
            console.error(`Error fetching weather for ${coords.lat},${coords.lon}:`, error);
            if (element) {
                element.innerHTML = 'Could not fetch weather data.';
                weatherData = null;
            }
            return null;
        }
    }

    async function searchNearbyPOI() {
        if (!primaryRoute) {
            routeInfoDiv.textContent = 'Please find a valid route before searching for POIs.';
            return;
        }

        if (poiSearchController) {
            poiSearchController.abort();
        }
        poiSearchController = new AbortController();
        const signal = poiSearchController.signal;

        const loaderContainer = document.getElementById('poi-loader-container');
        const searchBtn = document.getElementById('search-poi');
        const cancelBtn = document.getElementById('cancel-poi-search');
        const resultsCountDiv = document.getElementById('poi-results-count');
        const poiCategoryDropdown = document.getElementById('poi-category');

        loaderContainer.style.display = 'block';
        searchBtn.disabled = true;
        cancelBtn.style.display = 'block';
        poiCategoryDropdown.disabled = true;
        resultsCountDiv.textContent = '';
        updateLanguage(langSelector.value); // Update language for the loader text

        if (!poiLayer) {
            poiLayer = L.layerGroup().addTo(map);
        } else {
            poiLayer.clearLayers();
        }
        const addedPois = new Set();

        const poiCategory = poiCategoryDropdown.value;
        const overpassTags = {
            fuel: '["amenity"="fuel"]',
            ev_charging_station: '["amenity"="charging_station"]',
            car_repair: '["shop"="car_repair"]',
            restaurant: '["amenity"="restaurant"]',
            hotel: '["tourism"="hotel"]',
            tourism: '["tourism"="attraction"]',
            dot_office: '["office"="government"]["government"="transportation"]',
            police: '["amenity"="police"]',
            hospital: '["amenity"="hospital"]',
            atm: '["amenity"="atm"]',
            parking: '["amenity"="parking"]',
            pharmacy: '["amenity"="pharmacy"]'
        };

        const tag = overpassTags[poiCategory];
        if (!tag) {
            console.error('Unknown POI category:', poiCategory);
            // UI cleanup is handled in finally block
            return;
        }

        const selectedOption = poiCategoryDropdown.options[poiCategoryDropdown.selectedIndex];
        const categoryDisplayName = selectedOption.text;

        const routePoints = primaryRoute.geometry.coordinates.map(coord => ({ lat: coord[1], lon: coord[0] }));
        const proximityThreshold = searchRadius * 1000;
        const segmentLength = 100;

        try {
            for (let i = 0; i < routePoints.length; i += segmentLength) {
                if (signal.aborted) {
                    throw new DOMException('Search aborted by user.', 'AbortError');
                }

                const segment = routePoints.slice(i, i + segmentLength);
                const segmentBounds = L.latLngBounds(segment.map(p => [p.lat, p.lon]));
                const expandedBounds = segmentBounds.pad(0.1);
                const bbox = `${expandedBounds.getSouth()},${expandedBounds.getWest()},${expandedBounds.getNorth()},${expandedBounds.getEast()}`;
                const query = `[out:json][timeout:25];(node${tag}(${bbox});way${tag}(${bbox}););out center;`;
                const url = `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`;

                const response = await fetch(url, {
                    signal,
                    headers: { 'User-Agent': 'IntelligentRoutingWebApp/1.0' }
                });
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();

                if (data && data.elements) {
                    data.elements.forEach(poi => {
                        if (addedPois.has(poi.id)) return;

                        let poiPos;
                        if (poi.type === 'node') {
                            poiPos = { lat: poi.lat, lon: poi.lon };
                        } else if (poi.center) {
                            poiPos = { lat: poi.center.lat, lon: poi.center.lon };
                        }

                        if (poiPos) {
                            let isClose = false;
                            for (const routePoint of routePoints) {
                                if (getDistance(poiPos.lat, poiPos.lon, routePoint.lat, routePoint.lon) < proximityThreshold) {
                                    isClose = true;
                                    break;
                                }
                            }

                            if (isClose) {
                                addedPois.add(poi.id);
                                const marker = L.marker([poiPos.lat, poiPos.lon]);
                                const poiName = poi.tags.name ? poi.tags.name : 'Point of Interest';
                                marker.bindPopup(`<b>${categoryDisplayName.toUpperCase()}</b> - ${poiName}`);
                                marker.addTo(poiLayer);
                            }
                        }
                    });
                }
                resultsCountDiv.textContent = `${categoryDisplayName}: ${addedPois.size}`;
            }
        } catch (error) {
            if (error.name === 'AbortError') {
                console.log('POI search aborted.');
                resultsCountDiv.textContent = 'Search cancelled.';
            } else {
                console.error('Error fetching POIs:', error);
                resultsCountDiv.textContent = 'Error finding POIs.';
            }
        } finally {
            loaderContainer.style.display = 'none';
            searchBtn.disabled = false;
            cancelBtn.style.display = 'none';
            poiCategoryDropdown.disabled = false;
            poiSearchController = null;
        }
    }


    // Haversine distance formula to calculate distance between two lat/lon points in meters
    function getDistance(lat1, lon1, lat2, lon2) {
        const R = 6371e3; // metres
        const φ1 = lat1 * Math.PI/180; // φ, λ in radians
        const φ2 = lat2 * Math.PI/180;
        const Δφ = (lat2-lat1) * Math.PI/180;
        const Δλ = (lon2-lon1) * Math.PI/180;

        const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
                  Math.cos(φ1) * Math.cos(φ2) *
                  Math.sin(Δλ/2) * Math.sin(Δλ/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

        return R * c; // in metres
    }

    async function geocode(query) {
        const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`;
        try {
            const response = await fetch(url, { headers: { 'User-Agent': 'IntelligentRoutingWebApp/1.0' } });
            const data = await response.json();
            return (data && data.length > 0) ? { lat: data[0].lat, lon: data[0].lon } : null;
        } catch (error) { console.error('Geocoding error:', error); return null; }
    }

    map.on('click', async (e) => {
        const latlng = e.latlng;
        const address = await reverseGeocode(latlng);
        if (originInput.value && destinationInput.value) {
            destCoords = null;
            destinationInput.value = '';
            if (destinationMarker) { map.removeLayer(destinationMarker); destinationMarker = null; }
            originCoords = { lat: latlng.lat, lon: latlng.lng };
            originInput.value = address;
            if (originMarker) { originMarker.setLatLng(latlng); }
            else { originMarker = L.marker(latlng, { draggable: true, icon: greenIcon }).addTo(map).bindPopup('Origin').on('dragend', handleMarkerDrag); }
        } else if (!originInput.value) {
            originCoords = { lat: latlng.lat, lon: latlng.lng };
            originInput.value = address;
            if (originMarker) { originMarker.setLatLng(latlng); }
            else { originMarker = L.marker(latlng, { draggable: true, icon: greenIcon }).addTo(map).bindPopup('Origin').on('dragend', handleMarkerDrag); }
        } else {
            destCoords = { lat: latlng.lat, lon: latlng.lng };
            destinationInput.value = address;
            if (destinationMarker) { destinationMarker.setLatLng(latlng); }
            else { destinationMarker = L.marker(latlng, { draggable: true, icon: redIcon }).addTo(map).bindPopup('Destination').on('dragend', handleMarkerDrag); }
        }
    });

    async function handleMarkerDrag(e) {
        const marker = e.target;
        const position = marker.getLatLng();
        const address = await reverseGeocode(position);
        if (marker === originMarker) {
            originCoords = { lat: position.lat, lon: position.lng };
            originInput.value = address;
        } else if (marker === destinationMarker) {
            destCoords = { lat: position.lat, lon: position.lng };
            destinationInput.value = address;
        }
    }

    async function reverseGeocode(latlng) {
        const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latlng.lat}&lon=${latlng.lng}`;
        try {
            const response = await fetch(url, { headers: { 'User-Agent': 'IntelligentRoutingWebApp/1.0' } });
            const data = await response.json();
            return data.display_name || 'Unknown location';
        } catch (error) { console.error('Reverse geocoding error:', error); return 'Error fetching location'; }
    }

    originInput.addEventListener('input', () => {
        if (originInput.value === '') {
            originCoords = null;
            if (originMarker) { map.removeLayer(originMarker); originMarker = null; }
        }
    });

    destinationInput.addEventListener('input', () => {
        if (destinationInput.value === '') {
            destCoords = null;
            if (destinationMarker) { map.removeLayer(destinationMarker); destinationMarker = null; }
        }
    });

    async function showRouteWeather() {
        if (!primaryRoute) {
            alert('Please find a route first.');
            return;
        }
        if (weatherMarkerLayer) {
            map.removeLayer(weatherMarkerLayer);
        }
        weatherMarkerLayer = L.layerGroup().addTo(map);
        document.getElementById('weather-info').style.display = 'block'; // Show panel

        const coords = primaryRoute.geometry.coordinates;
        const start = { lat: coords[0][1], lon: coords[0][0] };
        const midPointIndex = Math.floor(coords.length / 2);
        const middle = { lat: coords[midPointIndex][1], lon: coords[midPointIndex][0] };
        const end = { lat: coords[coords.length - 1][1], lon: coords[coords.length - 1][0] };

        const points = [start, middle, end];

        for (const point of points) {
            // We pass null for the element because we're handling display ourselves
            const data = await getWeather(point, null);
            if (data) {
                const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
                const weatherIcon = L.icon({ iconUrl: iconUrl, iconSize: [50, 50] });
                L.marker([point.lat, point.lon], { icon: weatherIcon })
                 .addTo(weatherMarkerLayer)
                 .bindPopup(`${data.weather[0].description}, ${data.main.temp.toFixed(1)}°C`);
            }
        }
        // Also ensure the destination weather text is updated
        getWeather(end, document.getElementById('weather-info'));
    }

    function useCurrentLocation() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(async (position) => {
                const latlng = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };

                // Reuse the reverse geocode function
                const address = await reverseGeocode(latlng);

                // Set the origin input
                originInput.value = address;
                originCoords = { lat: latlng.lat, lon: latlng.lng };

                // Place or move the origin marker
                if (originMarker) {
                    originMarker.setLatLng(latlng);
                } else {
                    originMarker = L.marker(latlng, { draggable: true, icon: greenIcon })
                        .addTo(map)
                        .bindPopup('Origin')
                        .on('dragend', handleMarkerDrag);
                }
                // Center the map on the user's location
                map.setView(latlng, 13);

            }, (error) => {
                // Handle errors (e.g., user denies permission)
                alert(`Error getting location: ${error.message}`);
            });
        } else {
            alert('Geolocation is not supported by this browser.');
        }
    }

    let elevationChart = null;

    async function showElevationProfile() {
        if (!primaryRoute) {
            alert('Please find a route first.');
            return;
        }

        const coords = primaryRoute.geometry.coordinates;
        const step = Math.max(1, Math.ceil(coords.length / 400)); // Downsample for efficiency
        const locations = [];
        for (let i = 0; i < coords.length; i += step) {
            locations.push({
                "latitude": coords[i][1],
                "longitude": coords[i][0]
            });
        }

        const url = 'https://api.open-elevation.com/api/v1/lookup';
        const body = { "locations": locations };

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });

            if (!response.ok) {
                const errorText = await response.text();
                console.error("API Error Response:", errorText);
                throw new Error(`API responded with status ${response.status}`);
            }

            const data = await response.json();

            if (data.results && data.results.length > 0) {
                const elevationData = data.results.map(result => result.elevation);
                drawElevationChart(elevationData);
            } else {
                throw new Error("No elevation data in response.");
            }
        } catch (error) {
            console.error("Error fetching elevation data:", error);
            alert("Could not fetch elevation profile for the route.");
        }
    }

    function drawElevationChart(elevationData) {
        const modal = document.getElementById('elevation-modal');
        const canvas = document.getElementById('elevation-chart');

        if (elevationChart) {
            elevationChart.destroy();
        }

        const totalDistance = primaryRoute.distance / 1000; // in km
        const labels = elevationData.map((_, index) => {
            return ((index / (elevationData.length - 1)) * totalDistance).toFixed(1) + ' km';
        });

        elevationChart = new Chart(canvas, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Elevation (meters)',
                    data: elevationData,
                    fill: true,
                    backgroundColor: 'rgba(75, 192, 192, 0.2)',
                    tension: 0.1,
                    pointRadius: 0,
                    segment: {
                        borderColor: ctx => {
                            const y1 = ctx.p0.parsed.y;
                            const y2 = ctx.p1.parsed.y;
                            const slope = y2 - y1; // Simple elevation change
                            if (slope > 5) return 'red'; // Steep incline
                            if (slope < -5) return 'blue'; // Steep decline
                            return 'green'; // Flat / gentle slope
                        },
                    }
                }]
            },
            options: {
                plugins: {
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        title: {
                            display: true,
                            text: 'high(Meter)' // Changed as requested
                        }
                    },
                    x: {
                         title: {
                            display: true,
                            text: 'Distance (km)'
                        }
                    }
                }
            }
        });

        modal.style.display = 'block';
    }

    // --- Modal Logic ---
    const modal = document.getElementById('elevation-modal');
    const closeBtn = document.querySelector('.close-btn');

    closeBtn.onclick = function() {
        modal.style.display = "none";
    }
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }

    // --- Settings Modal Logic ---
    const settingsModal = document.getElementById('settings-modal');
    const settingsBtn = document.getElementById('settings-btn');
    const radiusSlider = document.getElementById('radius-slider');
    const radiusValueSpan = document.getElementById('radius-value');

    // Set initial slider value from settings
    radiusSlider.value = searchRadius;
    radiusValueSpan.textContent = `${searchRadius} km`;

    settingsBtn.onclick = function() {
        settingsModal.style.display = 'block';
    }

    radiusSlider.oninput = function() {
        searchRadius = this.value;
        radiusValueSpan.textContent = `${searchRadius} km`;
        localStorage.setItem('searchRadius', searchRadius);
    }

    // Generic close logic for all modals
    document.querySelectorAll('.modal .close-btn').forEach(btn => {
        btn.onclick = function() {
            btn.closest('.modal').style.display = "none";
        }
    });
    window.onclick = function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = "none";
        }
    }

    function populateLanguageSelector() {
        langSelector.innerHTML = ''; // Clear existing options
        for (const langCode in translations) {
            const option = document.createElement('option');
            option.value = langCode;
            option.textContent = `${translations[langCode].flag} ${translations[langCode].name}`;
            langSelector.appendChild(option);
        }
    }

    // Set initial language
    updateLanguage(langSelector.value);

    function showRouteInsights() {
        const lang = langSelector.value;
        const T = translations[lang].dynamic;
        const insightsModal = document.getElementById('insights-modal');
        const insightsContent = document.getElementById('insights-content');

        if (!primaryRoute) {
            alert(T.alert_insights_noRoute);
            return;
        }

        const distance = primaryRoute.distance / 1000; // in km
        const duration = primaryRoute.duration / 3600; // in hours
        const vehicleType = document.getElementById('profile-vehicle-type').value;

        // 1. Weather Analysis
        let weatherText;
        if (segmentedWeatherData.length > 0) {
            const uniqueWeather = [...new Set(segmentedWeatherData.map(w => w.weather[0].description))];
            weatherText = `Weather conditions may vary. Forecasts include: ${uniqueWeather.join(', ')}.`;
            if (lang === 'fa') {
                 weatherText = `شرایط آب و هوایی ممکن است متغیر باشد. پیش‌بینی‌ها شامل: ${uniqueWeather.join('، ')} است.`;
            }
        } else if (weatherData && weatherData.weather) {
            const temp = weatherData.main.temp;
            const desc = weatherData.weather[0].description;
            weatherText = T.insights_weather_main.replace('{description}', desc).replace('{temp}', temp.toFixed(1));
        } else {
            weatherText = T.insights_weather_unavailable;
        }

        // 2. Traffic Analysis
        let trafficText = T.insights_traffic_main;
        if (duration > (distance / 80)) {
            trafficText += T.insights_traffic_delayed;
        } else {
            trafficText += T.insights_traffic_light;
        }

        // 3. Risk Assessment
        const risks = new Set();
        if (duration > 8) risks.add(T.insights_risk_factor_fatigue_extreme);
        else if (duration > 4) risks.add(T.insights_risk_factor_fatigue_long);

        const now = new Date();
        const arrival = new Date(now.getTime() + primaryRoute.duration * 1000);
        if (arrival.getHours() < 6 || arrival.getHours() > 22 || (arrival.getDate() !== now.getDate())) {
            risks.add(T.risk_night_driving);
        }

        if (segmentedWeatherData.length > 0) {
             for (const segment of segmentedWeatherData) {
                if (segment.weather[0].id < 700) risks.add(T.insights_risk_factor_weather);
             }
        } else if (weatherData && weatherData.weather && weatherData.weather[0].id < 800) {
             risks.add(T.insights_risk_factor_weather);
        }
        if (vehicleType === 'motorcycle') {
             risks.add(T.insights_risk_factor_motorcycle);
        }

        let riskLevelKey = 'risk_level_low';
        if (risks.size > 4) riskLevelKey = 'risk_level_high';
        else if (risks.size > 1) riskLevelKey = 'risk_level_medium';

        let riskText = T.insights_risk_main.replace('{level}', T[riskLevelKey]);
        if (risks.size > 0) {
            riskText += T.insights_risk_due_to.replace('{factors}', Array.from(risks).join(', '));
        }

        // 4. Safety Tips
        const tips = new Set([
            T.insights_safety_tip_check_vehicle,
            T.insights_safety_tip_breaks,
            T.insights_safety_tip_alert
        ]);
        if (duration > 8) tips.add(T.insights_safety_tip_overnight);
        if (risks.has(T.risk_night_driving)) tips.add(T.safety_rec_night_driving);
        if (risks.has(T.insights_risk_factor_weather)) tips.add(T.insights_safety_tip_adverse_weather);
        if (vehicleType === 'motorcycle') tips.add(T.insights_safety_tip_motorcycle);

        const tipsHtml = Array.from(tips).map(tip => `<li>${tip}</li>`).join('');

        insightsContent.innerHTML = `
            ${T.insights_title_weather}
            <p>${weatherText}</p>
            ${T.insights_title_traffic}
            <p>${trafficText}</p>
            ${T.insights_title_risk}
            <p>${riskText}</p>
            ${T.insights_title_safety}
            <ul>${tipsHtml}</ul>
        `;

        insightsModal.style.display = 'block';
    }

    function showPrintableDirections() {
        const lang = langSelector.value;
        const T = translations[lang];
        const origin = originInput.value;
        const destination = destinationInput.value;

        if (!routeInstructions || routeInstructions.length === 0) {
            alert(T.noRouteForPrinting);
            return;
        }

        const printWindow = window.open('', '_blank');
        const directionSteps = routeInstructions.map((step, index) => {
            const distance = step.distance > 1000 ? `${(step.distance / 1000).toFixed(1)} km` : `${step.distance.toFixed(0)} m`;
            let instructionText = step.maneuver.instruction;
            if (!instructionText) {
                instructionText = T.dynamic.continueOn.replace('{streetName}', step.name || 'unnamed road');
            }
            return `<li>${instructionText} (${distance})</li>`;
        }).join('');

        const totalDistance = (primaryRoute.distance / 1000).toFixed(1);
        const totalDuration = (primaryRoute.duration / 3600).toFixed(1);

        printWindow.document.write(`
            <html>
                <head>
                    <title>${T.printableTitle}</title>
                    <style>
                        body { font-family: sans-serif; margin: 20px; }
                        h1, h2 { color: #333; }
                        ol { padding-left: 20px; }
                        li { margin-bottom: 10px; }
                        .summary { border-bottom: 1px solid #ccc; padding-bottom: 10px; margin-bottom: 20px; }
                        .no-print { margin-top: 20px; }
                        @media print {
                            .no-print { display: none; }
                        }
                    </style>
                </head>
                <body>
                    <h1>${T.printableTitle}</h1>
                    <div class="summary">
                        <h2>${T.tripSummary}</h2>
                        <p><b>${T.origin}</b> ${origin}</p>
                        <p><b>${T.destination}</b> ${destination}</p>
                        <p><b>${T.distance}</b> ${totalDistance} km</p>
                        <p><b>${T.duration}</b> ${totalDuration} ${T.hours}</p>
                    </div>
                    <ol>${directionSteps}</ol>
                    <div class="no-print">
                        <button onclick="window.print()">${T.print}</button>
                        <button onclick="window.close()">${T.close}</button>
                    </div>
                </body>
            </html>
        `);
        printWindow.document.close();
    }

    const radarApiKey = 'prj_live_pk_1a6206dd0be79a8ee13dde67c513351d43da35f5';

    async function getTrafficData(origin, destination) {
        if (!radarApiKey) {
            console.error("Radar API key is not set.");
            return null;
        }

        const url = `https://api.radar.io/v1/route/distance?origin=${origin.lat},${origin.lon}&destination=${destination.lat},${destination.lon}&modes=car`;

        try {
            const response = await fetch(url, {
                headers: {
                    'Authorization': radarApiKey
                }
            });
            const data = await response.json();
            if (data.meta.code !== 200) {
                console.error("Error fetching traffic data from Radar:", data.meta.message);
                return null;
            }
            return data.routes.car;
        } catch (error) {
            console.error('Error fetching traffic data:', error);
            return null;
        }
    }

    function drawTrafficRoute(route, trafficData) {
        if (!route || !trafficData) {
            return;
        }

        const duration = trafficData.duration.value;
        const distance = trafficData.distance.value;

        // Simple logic to determine traffic conditions
        // This is a basic example and can be improved with more sophisticated logic
        const averageSpeed = (distance / 1000) / (duration / 60); // km/h
        let color = 'green';
        if (averageSpeed < 40) {
            color = 'orange';
        }
        if (averageSpeed < 20) {
            color = 'red';
        }

        L.geoJSON(route.geometry, {
            style: { color: color, weight: 7, opacity: 0.9 }
        }).addTo(trafficLayer);
    }

    let trafficLayer = null;
    let isTrafficVisible = false;

    async function toggleTraffic() {
        if (!primaryRoute) {
            alert('Please find a route first.');
            return;
        }

        if (isTrafficVisible) {
            if (trafficLayer) {
                map.removeLayer(trafficLayer);
                trafficLayer = null;
            }
            isTrafficVisible = false;
        } else {
            const trafficData = await getTrafficData(originCoords, destCoords);
            if (trafficData) {
                trafficLayer = L.layerGroup().addTo(map);
                drawTrafficRoute(primaryRoute, trafficData);
                isTrafficVisible = true;
            }
        }
    }

    function toggleFullScreen() {
        const mapContainer = document.getElementById('map');
        if (!document.fullscreenElement) {
            mapContainer.requestFullscreen().catch(err => {
                alert(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
            });
        } else {
            document.exitFullscreen();
        }
    }

    function onFullScreenChange() {
        const fullscreenBtn = document.getElementById('fullscreen-btn');
        if (document.fullscreenElement) {
            fullscreenBtn.innerHTML = '&#x25A1;'; // Exit fullscreen symbol (square)
            fullscreenBtn.title = 'Exit Fullscreen';
        } else {
            fullscreenBtn.innerHTML = '&#x26F6;'; // Enter fullscreen symbol
            fullscreenBtn.title = 'Toggle Fullscreen';
        }
    }

    // Debounce function to limit the rate at which a function gets called.
    function debounce(func, wait) {
        let timeout;
        return function(...args) {
            const context = this;
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(context, args), wait);
        };
    }

    function saveProfile() {
        const profileData = {
            name: document.getElementById('profile-name').value,
            mobile: document.getElementById('profile-mobile').value,
            nationalId: document.getElementById('profile-national-id').value,
            plate: document.getElementById('profile-plate').value,
            vehicleType: document.getElementById('profile-vehicle-type').value,
            fuelConsumption: document.getElementById('profile-fuel-consumption').value,
            fuelType: document.getElementById('profile-fuel-type').value,
            language: document.getElementById('language').value
        };

        localStorage.setItem('userProfile', JSON.stringify(profileData));
        alert('Profile saved!');
        document.getElementById('profile-modal').style.display = 'none';

        // Re-apply language setting in case it was changed
        updateLanguage(profileData.language);
    }

    function loadProfile() {
        const profileData = JSON.parse(localStorage.getItem('userProfile'));

        if (profileData) {
            document.getElementById('profile-name').value = profileData.name || '';
            document.getElementById('profile-mobile').value = profileData.mobile || '';
            document.getElementById('profile-national-id').value = profileData.nationalId || '';
            document.getElementById('profile-plate').value = profileData.plate || '';
            document.getElementById('profile-vehicle-type').value = profileData.vehicleType || 'car';
            document.getElementById('profile-fuel-consumption').value = profileData.fuelConsumption || '8-10';
            document.getElementById('profile-fuel-type').value = profileData.fuelType || 'gasoline';

            if (profileData.language) {
                langSelector.value = profileData.language;
                updateLanguage(profileData.language);
            }
        }
    }

    // Use a ResizeObserver to handle map resizing more reliably.
    const mapContainer = document.getElementById('map');
    const resizeObserver = new ResizeObserver(debounce(() => {
        if (map) {
            map.invalidateSize();
        }
    }, 200)); // 200ms debounce delay

    resizeObserver.observe(mapContainer);

    // --- Initial Setup ---
    populateLanguageSelector();
    loadProfile(); // Load user profile from localStorage

    // Update language selector event listener to save profile
    langSelector.addEventListener('change', (e) => {
        const newLang = e.target.value;
        updateLanguage(newLang);
        // A small save just for language change
        const profileData = JSON.parse(localStorage.getItem('userProfile')) || {};
        profileData.language = newLang;
        localStorage.setItem('userProfile', JSON.stringify(profileData));
    });

    // Fetch live prices when the app loads
    fetchLivePrices();
    populateSavedRoutesDropdown(); // Populate saved routes on initial load

    // --- Export Functions ---
    function exportGPX() {
        if (!primaryRoute) {
            alert('Please find a route first to export.');
            return;
        }

        const points = primaryRoute.geometry.coordinates;
        let gpxContent = `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Astral Route" xmlns="http://www.topografix.com/GPX/1/1">
  <trk>
    <name>${originInput.value} to ${destinationInput.value}</name>
    <trkseg>`;

        points.forEach(point => {
            gpxContent += `
      <trkpt lat="${point[1]}" lon="${point[0]}"></trkpt>`;
        });

        gpxContent += `
    </trkseg>
  </trk>
</gpx>`;

        const blob = new Blob([gpxContent], { type: 'application/gpx+xml' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'route.gpx';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    function exportToXLSX() {
        const routeHistory = JSON.parse(localStorage.getItem('routeHistory')) || [];

        if (routeHistory.length === 0) {
            alert('No route history found to export.');
            return;
        }

        if (typeof XLSX === 'undefined') {
            console.error("SheetJS library (XLSX) is not loaded.");
            alert("The library required to generate Excel files is not loaded. Please check your internet connection.");
            return;
        }

        const headers = [
            "Date", "Origin", "Destination", "Distance", "Duration", "ETA", "Est. Fuel", "Est. Cost"
        ];

        const dataForSheet = [headers];

        routeHistory.forEach(record => {
            const dataRow = [
                record.date,
                record.origin,
                record.destination,
                record.distance,
                record.duration,
                record.eta,
                record.fuel,
                record.cost
            ];
            dataForSheet.push(dataRow);
        });

        const ws = XLSX.utils.aoa_to_sheet(dataForSheet);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Route History");

        // Generate a timestamp for the filename
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        XLSX.writeFile(wb, `astral_route_history_${timestamp}.xlsx`);
    }


    // --- Saved Routes Functions ---
    function saveRoute() {
        const origin = originInput.value.trim();
        const destination = destinationInput.value.trim();

        // We need coordinates to save a route accurately.
        if (!origin || !destination || !originCoords || !destCoords) {
            alert('Please find a route first to ensure accurate coordinates are saved.');
            return;
        }

        const savedRoutes = JSON.parse(localStorage.getItem('savedRoutes')) || [];
        const routeName = `${origin} to ${destination}`;

        // Check for duplicates based on name
        if (savedRoutes.some(route => route.name === routeName)) {
            alert('A route with this name is already saved.');
            return;
        }

        // Save the route with its coordinates
        savedRoutes.push({
            name: routeName,
            origin: origin,
            destination: destination,
            originCoords: originCoords, // Save the coordinates object
            destCoords: destCoords     // Save the coordinates object
        });
        localStorage.setItem('savedRoutes', JSON.stringify(savedRoutes));

        populateSavedRoutesDropdown();
        alert('Route saved successfully!');
    }

    function populateSavedRoutesDropdown() {
        const savedRoutes = JSON.parse(localStorage.getItem('savedRoutes')) || [];
        const dropdown = document.getElementById('saved-routes-dropdown');

        // Clear existing options except the default one
        dropdown.innerHTML = '<option value="" data-lang="savedRoutesDefault">Select a route to load</option>';

        savedRoutes.forEach((route, index) => {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = route.name;
            dropdown.appendChild(option);
        });

        updateLanguage(langSelector.value); // Re-apply translations
    }

    function loadSelectedRoute() {
        const savedRoutes = JSON.parse(localStorage.getItem('savedRoutes')) || [];
        const dropdown = document.getElementById('saved-routes-dropdown');
        const selectedIndex = dropdown.value;

        if (selectedIndex === "") {
            alert('Please select a route from the list.');
            return;
        }

        const selectedRoute = savedRoutes[selectedIndex];

        // Set input values
        originInput.value = selectedRoute.origin;
        destinationInput.value = selectedRoute.destination;

        // Set coordinates directly, bypassing the need for geocoding
        originCoords = selectedRoute.originCoords;
        destCoords = selectedRoute.destCoords;

        // Clear existing markers and place new ones for immediate visual feedback
        if (originMarker) { map.removeLayer(originMarker); }
        originMarker = L.marker([originCoords.lat, originCoords.lon], { draggable: true, icon: greenIcon })
            .addTo(map)
            .bindPopup('Origin')
            .on('dragend', handleMarkerDrag);

        if (destinationMarker) { map.removeLayer(destinationMarker); }
        destinationMarker = L.marker([destCoords.lat, destCoords.lon], { draggable: true, icon: redIcon })
            .addTo(map)
            .bindPopup('Destination')
            .on('dragend', handleMarkerDrag);

        // Zoom the map to fit the loaded markers
        map.fitBounds(L.latLngBounds([originCoords, destCoords]));

        // Automatically find the route after loading it
        findRoute();
    }

    function deleteSelectedRoute() {
        let savedRoutes = JSON.parse(localStorage.getItem('savedRoutes')) || [];
        const dropdown = document.getElementById('saved-routes-dropdown');
        const selectedIndex = dropdown.value;

        if (selectedIndex === "") {
            alert('Please select a route to delete.');
            return;
        }

        const routeNameToDelete = savedRoutes[selectedIndex].name;
        if (confirm(`Are you sure you want to delete the route: "${routeNameToDelete}"?`)) {
            savedRoutes.splice(selectedIndex, 1);
            localStorage.setItem('savedRoutes', JSON.stringify(savedRoutes));
            populateSavedRoutesDropdown();
            alert('Route deleted.');
        }
    }


    // --- GPS Tracking Functions ---

    function toggleGpsTracking() {
        if (gpsWatchId) {
            stopGpsTracking();
        } else {
            startGpsTracking();
        }
    }

    function startGpsTracking() {
        if (!primaryRoute) {
            alert('Please find a route first before starting GPS tracking.');
            return;
        }

        const trackBtn = document.getElementById('track-gps-btn');
        trackBtn.setAttribute('data-lang', 'trackGpsStop');
        updateLanguage(langSelector.value);
        trackBtn.classList.add('btn-danger');

        const options = {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        };

        gpsWatchId = navigator.geolocation.watchPosition(
            (position) => {
                const { latitude, longitude, heading } = position.coords;
                const latLng = [latitude, longitude];

                if (!userLocationMarker) {
                    userLocationMarker = L.marker(latLng, { icon: userLocationIcon }).addTo(map);
                    userLocationMarker.bindPopup("Your Location");
                } else {
                    userLocationMarker.setLatLng(latLng);
                }

                map.panTo(latLng);
            },
            (error) => {
                alert(`Error getting GPS location: ${error.message}`);
                stopGpsTracking();
            },
            options
        );
    }

    function stopGpsTracking() {
        if (gpsWatchId) {
            navigator.geolocation.clearWatch(gpsWatchId);
            gpsWatchId = null;
        }

        if (userLocationMarker) {
            map.removeLayer(userLocationMarker);
            userLocationMarker = null;
        }

        const trackBtn = document.getElementById('track-gps-btn');
        trackBtn.setAttribute('data-lang', 'trackGps');
        trackBtn.classList.remove('btn-danger');
        updateLanguage(langSelector.value); // Re-apply translation
    }
});
