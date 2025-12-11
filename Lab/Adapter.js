// ============================================
// ПАТТЕРН АДАПТЕР (ADAPTER) - Фитнес-версия
// ============================================

console.log("🔌 Адаптер паттерн загружен");

// Старая система (имперские единицы)
class LegacyFitnessTracker {
    constructor() {
        this.system = "Imperial"; // Имперская система
        this.version = "1.0";
        console.log("🕰️ Старый фитнес-трекер (имперская система)");
    }
    
    getSteps() {
        return {
            value: 10000,
            unit: "steps",
            description: "10,000 шагов"
        };
    }
    
    getDistance() {
        return {
            value: 5.2,
            unit: "miles",
            description: "5.2 мили"
        };
    }
    
    getCalories() {
        return {
            value: 450,
            unit: "calories",
            description: "450 калорий"
        };
    }
    
    getWeight() {
        return {
            value: 165,
            unit: "lbs",
            description: "165 фунтов"
        };
    }
    
    getHeartRate() {
        return {
            value: 72,
            unit: "bpm",
            description: "72 удара в минуту"
        };
    }
    
    display() {
        return `📟 Дисплей: ${this.getSteps().description}, ${this.getDistance().description}, ${this.getCalories().description}`;
    }
}

// Новая система (метрическая)
class ModernFitnessApp {
    constructor() {
        this.system = "Metric"; // Метрическая система
        this.version = "3.0";
        console.log("🖥️ Современное фитнес-приложение (метрическая система)");
    }
    
    showSteps(steps) {
        return `Шаги: ${steps.toLocaleString()}`;
    }
    
    showDistance(km) {
        return `Дистанция: ${km} км`;
    }
    
    showCalories(kcal) {
        return `Калории: ${kcal} ккал`;
    }
    
    showWeight(kg) {
        return `Вес: ${kg} кг`;
    }
    
    showHeartRate(bpm) {
        return `Пульс: ${bpm} уд/мин`;
    }
    
    showDashboard(data) {
        return [
            `👣 ${this.showSteps(data.steps)}`,
            `📍 ${this.showDistance(data.distance)}`,
            `🔥 ${this.showCalories(data.calories)}`,
            `⚖️  ${this.showWeight(data.weight)}`,
            `❤️  ${this.showHeartRate(data.heartRate)}`
        ];
    }
}

// Адаптер для преобразования старой системы в новую
class FitnessTrackerAdapter {
    constructor(legacyTracker) {
        this.legacyTracker = legacyTracker;
        this.modernApp = new ModernFitnessApp();
        console.log("🔄 Адаптер подключен: имперская → метрическая система");
    }
    
    // Конвертация шагов
    getSteps() {
        const steps = this.legacyTracker.getSteps().value;
        return {
            value: steps,
            original: steps,
            conversion: `${steps.toLocaleString()} шагов`
        };
    }
    
    // Конвертация миль в километры
    getDistanceInKM() {
        const miles = this.legacyTracker.getDistance().value;
        const km = (miles * 1.60934).toFixed(2);
        return {
            value: parseFloat(km),
            original: miles,
            conversion: `${miles} миль = ${km} км`
        };
    }
    
    // Конвертация калорий (1 калория = 1 килокалория в фитнесе)
    getCaloriesInKCAL() {
        const calories = this.legacyTracker.getCalories().value;
        return {
            value: calories,
            original: calories,
            conversion: `${calories} калорий = ${calories} килокалорий`
        };
    }
    
    // Конвертация фунтов в килограммы
    getWeightInKG() {
        const lbs = this.legacyTracker.getWeight().value;
        const kg = (lbs * 0.453592).toFixed(1);
        return {
            value: parseFloat(kg),
            original: lbs,
            conversion: `${lbs} фунтов = ${kg} кг`
        };
    }
    
    // Конвертация пульса (остается тем же)
    getHeartRateInBPM() {
        const bpm = this.legacyTracker.getHeartRate().value;
        return {
            value: bpm,
            original: bpm,
            conversion: `${bpm} уд/мин`
        };
    }
    
    // Отображение через современное приложение
    displayModernDashboard() {
        const data = {
            steps: this.getSteps().value,
            distance: this.getDistanceInKM().value,
            calories: this.getCaloriesInKCAL().value,
            weight: this.getWeightInKG().value,
            heartRate: this.getHeartRateInBPM().value
        };
        
        return this.modernApp.showDashboard(data);
    }
    
    // Сравнение старой и новой систем
    compareSystems() {
        return {
            legacy: {
                steps: this.legacyTracker.getSteps(),
                distance: this.legacyTracker.getDistance(),
                calories: this.legacyTracker.getCalories(),
                weight: this.legacyTracker.getWeight(),
                heartRate: this.legacyTracker.getHeartRate()
            },
            modern: {
                steps: this.getSteps(),
                distance: this.getDistanceInKM(),
                calories: this.getCaloriesInKCAL(),
                weight: this.getWeightInKG(),
                heartRate: this.getHeartRateInBPM()
            }
        };
    }
    
    // Сводка по конверсии
    getConversionSummary() {
        const conversions = [
            this.getDistanceInKM().conversion,
            this.getWeightInKG().conversion,
            this.getCaloriesInKCAL().conversion
        ];
        
        return [
            "📊 Сводка конверсии:",
            ...conversions,
            "✅ Все данные преобразованы в метрическую систему"
        ];
    }
}

// Демонстрационная функция
function demonstrateAdapter() {
    console.group("🎯 Демонстрация паттерна АДАПТЕР - Фитнес-версия");
    
    const legacyTracker = new LegacyFitnessTracker();
    const adapter = new FitnessTrackerAdapter(legacyTracker);
    
    console.log("📟 Старая система (имперские единицы):");
    console.log(`  ${legacyTracker.display()}`);
    console.log(`  Вес: ${legacyTracker.getWeight().description}`);
    
    console.log("\n🔄 Процесс адаптации:");
    adapter.getConversionSummary().forEach(line => console.log(`  ${line}`));
    
    console.log("\n🖥️ Новая система (метрические единицы):");
    adapter.displayModernDashboard().forEach(line => console.log(`  ${line}`));
    
    console.log("\n🔍 Детальное сравнение:");
    const comparison = adapter.compareSystems();
    console.log(`  Дистанция: ${comparison.legacy.distance.value} миль → ${comparison.modern.distance.value} км`);
    console.log(`  Вес: ${comparison.legacy.weight.value} фунтов → ${comparison.modern.weight.value} кг`);
    
    console.groupEnd();
    
    return {
        title: "🔌 Паттерн Адаптер",
        description: "Позволяет объектам с несовместимыми интерфейсами работать вместе. Преобразует интерфейс одного класса в интерфейс, ожидаемый клиентом.",
        realWorldExample: "Интеграция старого фитнес-трекера (мили/фунты) с современным приложением для здоровья (км/кг). Адаптер конвертирует единицы измерения и форматы данных.",
        advantages: [
            "✓ Совместимость несовместимых интерфейсов",
            "✓ Повторное использование старого кода",
            "✓ Гибкость в интеграции систем",
            "✓ Соблюдение принципа единственной ответственности",
            "✓ Легкое тестирование"
        ],
        codeExample: `// Старый интерфейс:
legacyTracker.getDistance(); // {value: 5.2, unit: "miles"}

// Новый интерфейс через адаптер:
adapter.getDistanceInKM(); // {value: 8.37, unit: "km"}

// Использование в современном приложении:
adapter.displayModernDashboard();`,
        emoji: "🔌"
    };
}

// Экспорт для использования в HTML
window.AdapterPattern = {
    LegacyFitnessTracker,
    ModernFitnessApp,
    FitnessTrackerAdapter,
    demonstrateAdapter,
    
    init: function() {
        console.log("🔌 Адаптер паттерн инициализирован и готов к демонстрации");
        return demonstrateAdapter();
    }
};