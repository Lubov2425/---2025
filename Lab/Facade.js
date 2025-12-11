// ============================================
// ПАТТЕРН ФАСАД (FACADE) - Фитнес-версия
// ============================================

console.log("🔧 Фасад паттерн загружен");

class FitnessTrackerFacade {
    constructor() {
        this.heartRateMonitor = new HeartRateMonitor();
        this.gpsTracker = new GPSTracker();
        this.calorieCalculator = new CalorieCalculator();
        this.formAnalyzer = new ExerciseFormAnalyzer();
        this.notificationSystem = new NotificationSystem();
        console.log("🏃 Фасад фитнес-трекера инициализирован");
    }
    
    // Упрощенный метод для начала тренировки
    startWorkout(workoutType) {
        const steps = [
            "🔍 Подготовка к тренировке...",
            this.gpsTracker.startTracking(),
            this.heartRateMonitor.startMonitoring(),
            this.notificationSystem.send("workout_started", { type: workoutType }),
            `✅ Начинаем ${this.getWorkoutTypeName(workoutType)} тренировку!`
        ];
        return steps;
    }
    
    // Упрощенный метод для мониторинга во время тренировки
    monitorWorkout() {
        const currentHR = this.heartRateMonitor.getCurrentHeartRate();
        const calories = this.calorieCalculator.calculateCalories(currentHR);
        const distance = this.gpsTracker.getCurrentDistance();
        const pace = this.gpsTracker.getCurrentPace();
        
        return [
            "📊 Статус тренировки:",
            `❤️  Пульс: ${currentHR} уд/мин (${this.heartRateMonitor.getZone(currentHR)})`,
            `🔥 Калории: ${calories} ккал`,
            `📍 Дистанция: ${distance} км`,
            `🏃 Темп: ${pace} мин/км`,
            this.formAnalyzer.checkForm() ? "✅ Техника выполнения: отлично" : "⚠️  Следите за техникой"
        ];
    }
    
    // Упрощенный метод для завершения тренировки
    endWorkout() {
        const summary = this.getWorkoutSummary();
        const steps = [
            "🏁 Завершение тренировки...",
            this.gpsTracker.stopTracking(),
            this.heartRateMonitor.stopMonitoring(),
            ...summary,
            this.notificationSystem.send("workout_completed", { calories: summary[1].match(/\d+/)[0] }),
            "🎉 Тренировка завершена! Отличная работа!"
        ];
        return steps;
    }
    
    // Получение сводки тренировки
    getWorkoutSummary() {
        const totalDistance = this.gpsTracker.getTotalDistance();
        const avgHeartRate = this.heartRateMonitor.getAverageHeartRate();
        const totalCalories = this.calorieCalculator.getTotalCalories();
        const duration = this.gpsTracker.getDuration();
        
        return [
            `📊 Сводка тренировки:`,
            `🔥 Всего сожжено: ${totalCalories} ккал`,
            `📍 Общая дистанция: ${totalDistance} км`,
            `⏱️  Длительность: ${duration} мин`,
            `❤️  Средний пульс: ${avgHeartRate} уд/мин`,
            `🏆 Зона нагрузки: ${this.heartRateMonitor.getZone(avgHeartRate)}`
        ];
    }
    
    // Упрощенный метод для утренней разминки
    startMorningRoutine() {
        return [
            "🌅 Утренняя разминка:",
            this.heartRateMonitor.startMonitoring(),
            "🧘 Легкая растяжка (5 минут)",
            "🤸 Динамические упражнения (5 минут)",
            "💨 Дыхательные упражнения (3 минуты)",
            this.heartRateMonitor.stopMonitoring(),
            "✅ Разминка завершена. Хорошего дня!"
        ];
    }
    
    getWorkoutTypeName(type) {
        const types = {
            'running': 'беговую',
            'cycling': 'велосипедную',
            'strength': 'силовую',
            'hiit': 'ВИИТ',
            'yoga': 'йога'
        };
        return types[type] || type;
    }
}

// Сложные подсистемы, скрытые за фасадом
class HeartRateMonitor {
    startMonitoring() { 
        return "❤️  Мониторинг пульса начат"; 
    }
    
    stopMonitoring() { 
        return "⏹️  Мониторинг пульса остановлен"; 
    }
    
    getCurrentHeartRate() {
        // Симуляция данных пульса
        return Math.floor(60 + Math.random() * 100);
    }
    
    getAverageHeartRate() {
        return Math.floor(70 + Math.random() * 50);
    }
    
    getZone(heartRate) {
        if (heartRate < 100) return "Разминка";
        if (heartRate < 130) return "Легкая нагрузка";
        if (heartRate < 150) return "Средняя нагрузка";
        if (heartRate < 170) return "Высокая нагрузка";
        return "Максимальная нагрузка";
    }
}

class GPSTracker {
    startTracking() { 
        return "📍 GPS трекинг активирован"; 
    }
    
    stopTracking() { 
        return "📍 GPS трекинг остановлен"; 
    }
    
    getCurrentDistance() {
        // Симуляция дистанции в км
        return (Math.random() * 5).toFixed(2);
    }
    
    getTotalDistance() {
        return (Math.random() * 10).toFixed(2);
    }
    
    getCurrentPace() {
        // Темп в минутах на км
        return (4 + Math.random() * 3).toFixed(1);
    }
    
    getDuration() {
        // Длительность в минутах
        return Math.floor(15 + Math.random() * 45);
    }
}

class CalorieCalculator {
    calculateCalories(heartRate) {
        // Упрощенная формула расчета калорий
        return Math.floor((heartRate - 60) * 0.5 * 10);
    }
    
    getTotalCalories() {
        return Math.floor(100 + Math.random() * 400);
    }
}

class ExerciseFormAnalyzer {
    checkForm() {
        // Симуляция анализа формы выполнения упражнений
        return Math.random() > 0.3; // 70% шанс что техника правильная
    }
    
    getFeedback() {
        const tips = [
            "Держите спину прямо",
            "Контролируйте дыхание",
            "Не сгибайте колени слишком сильно",
            "Напрягайте корпус"
        ];
        return tips[Math.floor(Math.random() * tips.length)];
    }
}

class NotificationSystem {
    send(type, data) {
        const messages = {
            'workout_started': `🏃 Тренировка "${data.type}" начата`,
            'workout_completed': `🎉 Тренировка завершена! Сожжено ${data.calories} ккал`,
            'heart_rate_high': `⚠️  Высокий пульс! Снизьте интенсивность`,
            'goal_achieved': `🏆 Цель дня достигнута!`
        };
        
        return messages[type] || `🔔 Уведомление: ${type}`;
    }
}

// Демонстрационная функция
function demonstrateFacade() {
    console.group("🎯 Демонстрация паттерна ФАСАД - Фитнес-версия");
    
    const fitnessTracker = new FitnessTrackerFacade();
    
    console.log("🏃 Начинаем беговую тренировку:");
    fitnessTracker.startWorkout('running').forEach(step => console.log(`  ${step}`));
    
    console.log("\n📊 Мониторинг во время тренировки:");
    fitnessTracker.monitorWorkout().forEach(step => console.log(`  ${step}`));
    
    console.log("\n🌅 Утренняя разминка:");
    fitnessTracker.startMorningRoutine().forEach(step => console.log(`  ${step}`));
    
    console.log("\n🏁 Завершаем тренировку:");
    fitnessTracker.endWorkout().forEach(step => console.log(`  ${step}`));
    
    console.groupEnd();
    
    return {
        title: "🎭 Паттерн Фасад",
        description: "Предоставляет простой интерфейс к сложной системе подсистем. Скрывает сложность управления различными системами фитнес-трекинга за единым контроллером.",
        realWorldExample: "Управление умными часами для тренировок: вместо ручного мониторинга пульса, GPS, подсчета калорий и анализа техники по отдельности — одна кнопка 'Начать тренировку'.",
        advantages: [
            "✓ Упрощает использование сложной системы",
            "✓ Снижает связанность кода",
            "✓ Предоставляет удобный интерфейс",
            "✓ Легко добавлять новые функции",
            "✓ Изоляция изменений в подсистемах"
        ],
        codeExample: `// Вместо этого:
gps.startTracking();
hrMonitor.startMonitoring();
calories.startCalculation();
notifications.send('start');

// Используем фасад:
fitnessTracker.startWorkout('running');`,
        emoji: "🎭"
    };
}

// Экспорт для использования в HTML
window.FacadePattern = {
    FitnessTrackerFacade,
    demonstrateFacade,
    
    init: function() {
        console.log("🎭 Фасад паттерн инициализирован и готов к демонстрации");
        return demonstrateFacade();
    }
};