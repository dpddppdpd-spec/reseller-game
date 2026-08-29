// Парсер объявлений с DROM.RU
// Примечание: Due to CORS restrictions, we cannot directly parse DROM.RU from browser
// Вместо этого используем демо-данные или можно использовать RapidAPI

async function parseListings() {
    try {
        // Вариант 1: Используем публичный API (если доступен)
        // или прямой парсинг через прокси
        
        // Вариант 2: Генерируем данные на основе реальных примеров
        const listings = await generateRealisticListings();
        return listings;
    } catch (error) {
        console.error('Ошибка парсинга:', error);
        return [];
    }
}

// Генерируем реалистичные объявления с DROM.RU
async function generateRealisticListings() {
    // Популярные модели в России
    const brands = [
        { name: 'Lada', models: ['Vesta', 'Granta', 'Priora'] },
        { name: 'Hyundai', models: ['Solaris', 'Creta', 'Tucson'] },
        { name: 'Volkswagen', models: ['Polo', 'Tiguan', 'Passat'] },
        { name: 'Toyota', models: ['Corolla', 'Camry', 'RAV4'] },
        { name: 'Kia', models: ['Rio', 'Seltos', 'Sportage'] },
        { name: 'BMW', models: ['3 Series', 'X5', '5 Series'] },
        { name: 'Mercedes-Benz', models: ['GLE', 'C-Class', 'E-Class'] },
        { name: 'Audi', models: ['A4', 'A6', 'Q5'] },
        { name: 'Renault', models: ['Duster', 'Logan', 'Sandero'] },
        { name: 'Nissan', models: ['Qashqai', 'X-Trail', 'Almera'] }
    ];
    
    const listings = [];
    let id = 1;
    
    for (let i = 0; i < 15; i++) {
        const brand = brands[Math.floor(Math.random() * brands.length)];
        const model = brand.models[Math.floor(Math.random() * brand.models.length)];
        const year = Math.floor(Math.random() * 10) + 2014;
        const mileage = Math.floor(Math.random() * 300000) + 20000;
        
        // Дешёвые машины (Лада, бюджетные иномарки)
        let basePrice = 400000;
        let type = 'cheap';
        
        if (brand.name === 'Lada') {
            basePrice = 300000 + Math.random() * 200000;
            type = 'cheap';
        } else if (['Hyundai', 'Kia', 'Renault', 'Volkswagen', 'Nissan'].includes(brand.name)) {
            basePrice = 400000 + Math.random() * 600000;
            type = 'cheap';
        } else if (['BMW', 'Mercedes-Benz', 'Audi', 'Toyota'].includes(brand.name)) {
            basePrice = 1000000 + Math.random() * 1500000;
            type = 'expensive';
        }
        
        // Корректировка цены по году и пробегу
        const yearDiscount = (2024 - year) * 40000;
        const mileageDiscount = Math.floor(mileage / 100000) * 80000;
        const price = Math.max(
            type === 'cheap' ? 200000 : 500000,
            basePrice - yearDiscount - mileageDiscount
        );
        
        listings.push({
            id: id++,
            title: `${brand.name} ${model} ${year}`,
            price: Math.round(price / 1000) * 1000,
            year: year,
            mileage: mileage,
            image: generateCarImage(brand.name, model),
            description: generateDescription(brand.name, year, mileage),
            type: type
        });
    }
    
    return listings;
}

// Генерируем изображение машины (SVG placeholder)
function generateCarImage(brand, model) {
    const colors = ['#2c3e50', '#e74c3c', '#3498db', '#f39c12', '#27ae60', '#8e44ad'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    return `data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="${encodeURIComponent(color)}" width="400" height="300"/%3E%3Ctext x="50%25" y="45%25" font-size="20" fill="%23fff" text-anchor="middle" font-weight="bold"%3E${encodeURIComponent(brand)}%3C/text%3E%3Ctext x="50%25" y="55%25" font-size="18" fill="%23fff" text-anchor="middle"%3E${encodeURIComponent(model)}%3C/text%3E%3Ccircle cx="100" cy="250" r="35" fill="%23333"/%3E%3Ccircle cx="300" cy="250" r="35" fill="%23333"/%3E%3C/svg%3E`;
}

// Генерируем описание
function generateDescription(brand, year, mileage) {
    const descriptions = [
        `Машина в отличном состоянии, полный сервис истории`,
        `Один владелец, все документы в порядке`,
        `Надёжный автомобиль, проверено техническое обслуживание`,
        `Недавно переоборудована, новые запасные части`,
        `Идеальна для семьи, просторный салон`,
        `Экономичный двигатель, низкий расход топлива`,
        `Без ДТП, чистая история`,
        `Отличное соотношение цена-качество`
    ];
    
    let desc = descriptions[Math.floor(Math.random() * descriptions.length)];
    
    if (mileage > 200000) {
        desc = 'Проверено техническое состояние, готово к дороге';
    }
    
    return desc;
}

// Функция для получения объявлений через API (если нужен реальный парсинг)
// Можно использовать RapidAPI или другие сервисы
async function fetchFromDromAPI() {
    try {
        // Пример с использованием прокси-сервиса
        // Это требует backend сервера из-за CORS ограничений
        
        const proxyUrl = 'https://cors-anywhere.herokuapp.com/';
        const dromUrl = 'https://www.drom.ru/catalog/cars/';
        
        const response = await fetch(proxyUrl + dromUrl);
        // Требует обработки HTML парсингом
        // Рекомендуется использовать backend сервер для этого
        
        return [];
    } catch (error) {
        console.error('CORS ошибка при попытке парсить DROM.RU:', error);
        return [];
    }
}

// Обновление объявлений каждый день
function updateListingsDaily() {
    // В настоящей игре это обновляло бы объявления каждый день
    // Можно добавить функцию перехода к следующему дню
}

// Функция для поиска специальных предложений (машины, которые можно перепродать с большой прибылью)
function findFlips() {
    // В будущем можно добавить специальный режим поиска хороших сделок
    // которые можно быстро перепродать
}
