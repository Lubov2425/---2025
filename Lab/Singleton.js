// ============================================
// ПАТТЕРН ОДИНОЧКА (SINGLETON) - Фитнес-версия
// ============================================

console.log("👑 Паттерн Одиночка загружен");

class FitnessDataManager {
    constructor() {
        // Проверяем, существует ли уже экземпляр
        if (FitnessDataManager.instance) {
            console.log("⚠️ Экземпляр уже существует, возвращаем существующий");
            return FitnessDataManager.instance;
        }
        
        console.log("🏛️ Инициализация единого менеджера фитнес-данных");
        this.instanceId = `FITNESS-${Date.now()}`;
        this.userProfile = null;
        this.workoutHistory = [];
        this.activeWorkouts = [];
        this.fitnessDevices = [];
        this.userSettings = {};
        this.achievements = [];
        this.nextWorkoutId = 1001;
        this.nextDeviceId = 2001;
        
        // Инициализация начальными данными
        this.initializeDefaultData();
        
        // Сохраняем экземпляр
        FitnessDataManager.instance = this;
        
        console.log(`✅ Менеджер данных создан: ${this.instanceId}`);
    }
    
    initializeDefaultData() {
        // Создаем дефолтный профиль пользователя
        this.userProfile = {
            id: 1,
            name: "Демо Пользователь",
            age: 28,
            weight: 75, // кг
            height: 180, // см
            fitnessLevel: "intermediate",
            dailyGoal: 500, // калорий
            weeklyGoal: 5, // тренировок в неделю
            joinDate: new Date().toISOString().split('T')[0]
        };
        
        // Инициализируем настройки
        this.userSettings = {
            notifications: true,
            autoSync: true,
            darkMode: false,
            measurementSystem: 'metric', // metric или imperial
            language: 'ru',
            privacy: 'public'
        };
        
        // Добавляем несколько демо-тренировок в историю
        this.addDemoWorkouts();
        
        // Регистрируем несколько устройств
        this.registerFitnessDevice("Смарт-часы FitPro", "smartwatch", true);
        this.registerFitnessDevice("Фитнес-браслет HealthBand", "band", true);
        this.registerFitnessDevice("Умные весы BodyScale", "scale", false);
    }
    
    addDemoWorkouts() {
        const demoWorkouts = [
            { type: "cardio", duration: 45, calories: 320, date: "2024-01-15" },
            { type: "strength", duration: 60, calories: 280, date: "2024-01-16" },
            { type: "hiit", duration: 20, calories: 250, date: "2024-01-17" },
            { type: "yoga", duration: 30, calories: 120, date: "2024-01-18" }
        ];
        
        demoWorkouts.forEach(workout => {
            this.addWorkoutToHistory(workout);
        });
    }
    
    setUserProfile(profileData) {
        this.userProfile = { ...this.userProfile, ...profileData };
        console.log(`✅ Профиль пользователя обновлен: ${this.userProfile.name}`);
        return this.userProfile;
    }
    
    addWorkoutToHistory(workoutData) {
        const workout = {
            id: this.nextWorkoutId++,
            ...workoutData,
            timestamp: new Date().toISOString(),
            completed: true
        };
        
        this.workoutHistory.push(workout);
        
        // Обновляем статистику пользователя
        this.updateUserStats(workout);
        
        console.log(`✅ Тренировка добавлена в историю: ${workout.type} (${workout.calories} ккал)`);
        return workout;
    }
    
    startNewWorkout(type, duration) {
        const workout = {
            id: this.nextWorkoutId++,
            type,
            duration,
            startTime: new Date().toISOString(),
            status: "active",
            calories: 0,
            exercises: []
        };
        
        this.activeWorkouts.push(workout);
        console.log(`▶️ Начата новая тренировка: ${type} (${duration} мин)`);
        return workout;
    }
    
    completeWorkout(workoutId, calories, exercises) {
        const workoutIndex = this.activeWorkouts.findIndex(w => w.id === workoutId);
        
        if (workoutIndex === -1) {
            console.log(`❌ Тренировка #${workoutId} не найдена`);
            return null;
        }
        
        const workout = this.activeWorkouts[workoutIndex];
        workout.status = "completed";
        workout.endTime = new Date().toISOString();
        workout.calories = calories;
        workout.exercises = exercises;
        
        // Перемещаем в историю
        this.workoutHistory.push({...workout});
        this.activeWorkouts.splice(workoutIndex, 1);
        
        // Обновляем статистику
        this.updateUserStats(workout);
        
        console.log(`🏁 Тренировка завершена: ${workout.type}, ${calories} ккал`);
        return workout;
    }
    
    updateUserStats(workout) {
        // Здесь можно обновлять различные статистики пользователя
        this.userProfile.totalWorkouts = (this.userProfile.totalWorkouts || 0) + 1;
        this.userProfile.totalCalories = (this.userProfile.totalCalories || 0) + workout.calories;
        this.userProfile.lastWorkoutDate = workout.timestamp || workout.endTime;
    }
    
    registerFitnessDevice(name, type, connected) {
        const device = {
            id: this.nextDeviceId++,
            name,
            type,
            connected,
            lastSync: connected ? new Date().toISOString() : null,
            battery: connected ? Math.floor(Math.random() * 100) : 0
        };
        
        this.fitnessDevices.push(device);
        console.log(`📱 Устройство зарегистрировано: ${name} (${type})`);
        return device;
    }
    
    disconnectDevice(deviceId) {
        const device = this.fitnessDevices.find(d => d.id === deviceId);
        if (device) {
            device.connected = false;
            console.log(`🔌 Устройство отключено: ${device.name}`);
        }
        return device;
    }
    
    getStatistics() {
        const today = new Date().toISOString().split('T')[0];
        const weeklyWorkouts = this.workoutHistory.filter(w => {
            const workoutDate = w.timestamp.split('T')[0];
            const daysDiff = Math.floor((new Date(today) - new Date(workoutDate)) / (1000 * 60 * 60 * 24));
            return daysDiff <= 7;
        }).length;
        
        const totalCaloriesWeek = this.workoutHistory
            .filter(w => {
                const workoutDate = w.timestamp.split('T')[0];
                const daysDiff = Math.floor((new Date(today) - new Date(workoutDate)) / (1000 * 60 * 60 * 24));
                return daysDiff <= 7;
            })
            .reduce((sum, w) => sum + (w.calories || 0), 0);
        
        return {
            user: this.userProfile.name,
            totalWorkouts: this.workoutHistory.length,
            activeWorkouts: this.activeWorkouts.length,
            connectedDevices: this.fitnessDevices.filter(d => d.connected).length,
            weeklyWorkouts,
            totalCaloriesWeek,
            caloriesToday: this.workoutHistory
                .filter(w => w.timestamp && w.timestamp.split('T')[0] === today)
                .reduce((sum, w) => sum + (w.calories || 0), 0),
            goalProgress: Math.min(100, Math.round((totalCaloriesWeek / (this.userProfile.dailyGoal * 7)) * 100))
        };
    }
    
    getDeviceStatus() {
        return this.fitnessDevices.map(device => ({
            name: device.name,
            connected: device.connected ? '✅' : '❌',
            battery: device.connected ? `${device.battery}%` : 'N/A',
            lastSync: device.lastSync ? new Date(device.lastSync).toLocaleTimeString() : 'Никогда'
        }));
    }
    
    getManagerInfo() {
        return {
            id: this.instanceId,
            initialized: this.userProfile.joinDate,
            version: "2.0.0",
            server: "fitness-api.example.com",
            lastSync: new Date().toISOString()
        };
    }
    
    // Статический метод для получения экземпляра
    static getInstance() {
        if (!FitnessDataManager.instance) {
            new FitnessDataManager();
        }
        return FitnessDataManager.instance;
    }
}

// Демонстрационная функция
function demonstrateSingleton() {
    console.group("🎯 Демонстрация паттерна ОДИНОЧКА - Фитнес-версия");
    
    // Пытаемся создать несколько экземпляров
    console.log("🔄 Попытка создать первый экземпляр:");
    const manager1 = new FitnessDataManager();
    
    console.log("\n🔄 Попытка создать второй экземпляр:");
    const manager2 = new FitnessDataManager();
    
    console.log("\n🔍 Проверка идентичности экземпляров:");
    console.log(`  manager1 === manager2: ${manager1 === manager2}`);
    console.log(`  ID менеджера 1: ${manager1.instanceId}`);
    console.log(`  ID менеджера 2: ${manager2.instanceId}`);
    
    // Демонстрация функционала
    console.log("\n📊 Статистика пользователя:");
    const stats = manager1.getStatistics();
    console.log(`  Пользователь: ${stats.user}`);
    console.log(`  Всего тренировок: ${stats.totalWorkouts}`);
    console.log(`  Калорий за неделю: ${stats.totalCaloriesWeek}`);
    console.log(`  Прогресс цели: ${stats.goalProgress}%`);
    
    console.log("\n📱 Статус устройств:");
    const devices = manager1.getDeviceStatus();
    devices.forEach(device => {
        console.log(`  ${device.name}: ${device.connected}, Батарея: ${device.battery}`);
    });
    
    // Тестирование тренировки
    console.log("\n🏋️ Тест новой тренировки:");
    const newWorkout = manager1.startNewWorkout("strength", 60);
    if (newWorkout) {
        console.log(`  Начата: ${newWorkout.type}, ID: ${newWorkout.id}`);
        
        // Завершаем тренировку
        setTimeout(() => {
            const completed = manager1.completeWorkout(newWorkout.id, 350, [
                { name: "Приседания", sets: 4, reps: 12 },
                { name: "Жим лежа", sets: 4, reps: 10 }
            ]);
            if (completed) {
                console.log(`  Завершена: ${completed.type}, ${completed.calories} ккал`);
            }
        }, 100);
    }
    
    console.groupEnd();
    
    return {
        title: "👑 Паттерн Одиночка",
        description: "Гарантирует, что класс имеет только один экземпляр, и предоставляет глобальную точку доступа к этому экземпляру. Контролирует создание объекта, запрещая создание дополнительных экземпляров.",
        realWorldExample: "Единый менеджер данных фитнес-приложения. Должен существовать только один центральный репозиторий для хранения профиля пользователя, истории тренировок и подключенных устройств.",
        advantages: [
            "✓ Контроль над единственным экземпляром",
            "✓ Глобальный доступ к объекту",
            "✓ Ленивая инициализация",
            "✓ Сокращение использования памяти",
            "✓ Согласованность данных"
        ],
        codeExample: `// Всегда получаем один и тот же экземпляр:
const manager1 = FitnessDataManager.getInstance();
const manager2 = FitnessDataManager.getInstance();

console.log(manager1 === manager2); // true
console.log(manager1.getStatistics()); // Та же статистика`,
        emoji: "👑"
    };
}

// Экспорт для использования в HTML
window.SingletonPattern = {
    FitnessDataManager,
    demonstrateSingleton,
    
    init: function() {
        console.log("👑 Паттерн Одиночка инициализирован и готов к демонстрации");
        return demonstrateSingleton();
    }
};