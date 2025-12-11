// ============================================
// ПАТТЕРН ПРОТОТИП (PROTOTYPE) - Фитнес-версия
// ============================================

console.log("🌀 Паттерн Прототип загружен");

class ExercisePrototype {
    constructor(name, category, duration, difficulty, equipment = []) {
        this.name = name;
        this.category = category; // cardio, strength, flexibility, balance
        this.duration = duration; // в секундах
        this.difficulty = difficulty; // 1-5
        this.equipment = equipment;
        this.muscleGroups = [];
        this.benefits = [];
        this.instructions = [];
        this.videoUrl = null;
        this.exerciseId = `EX-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
        
        console.log(`🏭 Создан прототип упражнения: ${name} (${this.exerciseId})`);
    }
    
    // Метод для глубокого клонирования
    clone(customId = null) {
        console.log(`🌀 Клонирование: ${this.name} → новый экземпляр`);
        
        // Создаем новый объект с теми же свойствами
        const cloned = new ExercisePrototype(
            this.name,
            this.category,
            this.duration,
            this.difficulty,
            [...this.equipment]
        );
        
        // Копируем массивы и объекты
        cloned.muscleGroups = [...this.muscleGroups];
        cloned.benefits = [...this.benefits];
        cloned.instructions = [...this.instructions];
        cloned.videoUrl = this.videoUrl;
        
        // Новый ID для клона
        if (customId) {
            cloned.exerciseId = customId;
        } else {
            cloned.exerciseId = `${this.exerciseId}-CLONE-${Date.now().toString().slice(-4)}`;
        }
        
        // Добавляем метку о клонировании
        cloned.benefits.push(`Клонирован от ${this.exerciseId}`);
        
        return cloned;
    }
    
    // Методы для кастомизации
    addMuscleGroup(muscle) {
        this.muscleGroups.push(muscle);
        return this;
    }
    
    addBenefit(benefit) {
        this.benefits.push(benefit);
        return this;
    }
    
    addInstruction(instruction) {
        this.instructions.push(instruction);
        return this;
    }
    
    setVideo(url) {
        this.videoUrl = url;
        return this;
    }
    
    setDifficulty(level) {
        this.difficulty = level;
        return this;
    }
    
    // Информация об упражнении
    getInfo() {
        return {
            id: this.exerciseId,
            name: this.name,
            category: this.getCategoryName(),
            duration: `${this.duration} сек`,
            difficulty: `${this.difficulty}/5`,
            equipment: this.equipment.length > 0 ? this.equipment : ["Не требуется"],
            muscleGroups: this.muscleGroups.length > 0 ? this.muscleGroups : ["Общее"],
            benefits: this.benefits.length > 0 ? this.benefits : ["Улучшение физической формы"],
            instructions: this.instructions.length > 0 ? this.instructions : ["Выполняйте технично"],
            hasVideo: !!this.videoUrl
        };
    }
    
    getCategoryName() {
        const categories = {
            'cardio': 'Кардио',
            'strength': 'Силовое',
            'flexibility': 'Растяжка',
            'balance': 'Баланс',
            'warmup': 'Разминка',
            'cooldown': 'Заминка'
        };
        return categories[this.category] || this.category;
    }
    
    display() {
        const info = this.getInfo();
        return [
            `💪 ${info.name} (${info.id})`,
            `📊 Категория: ${info.category}, Сложность: ${info.difficulty}`,
            `⏱️  Длительность: ${info.duration}`,
            `🎯 Мышечные группы: ${info.muscleGroups.join(', ')}`,
            `🛠️  Оборудование: ${info.equipment.join(', ')}`,
            `✅ Польза: ${info.benefits.slice(0, 2).join(', ')}`
        ];
    }
}

// Фабрика прототипов упражнений
class ExercisePrototypeFactory {
    constructor() {
        this.prototypes = {};
        this.initializeDefaultPrototypes();
    }
    
    initializeDefaultPrototypes() {
        // Базовые прототипы упражнений
        this.prototypes.pushup = new ExercisePrototype("Отжимания", "strength", 60, 3)
            .addMuscleGroup("Грудь")
            .addMuscleGroup("Трицепсы")
            .addMuscleGroup("Плечи")
            .addBenefit("Укрепление верхней части тела")
            .addBenefit("Развитие силы кора")
            .addInstruction("Поставьте руки на ширине плеч")
            .addInstruction("Держите тело прямо")
            .addInstruction("Опускайтесь до угла 90 градусов в локтях")
            .setVideo("https://example.com/pushups");
            
        this.prototypes.squat = new ExercisePrototype("Приседания", "strength", 45, 2)
            .addMuscleGroup("Квадрицепсы")
            .addMuscleGroup("Ягодицы")
            .addMuscleGroup("Бицепсы бедра")
            .addBenefit("Укрепление ног и ягодиц")
            .addBenefit("Улучшение осанки")
            .addInstruction("Стойте прямо, ноги на ширине плеч")
            .addInstruction("Опускайтесь как будто садитесь на стул")
            .addInstruction("Колени не должны выходить за носки")
            .setVideo("https://example.com/squats");
            
        this.prototypes.plank = new ExercisePrototype("Планка", "strength", 120, 3)
            .addMuscleGroup("Пресс")
            .addMuscleGroup("Спина")
            .addMuscleGroup("Плечи")
            .addBenefit("Укрепление кора")
            .addBenefit("Улучшение осанки")
            .addBenefit("Развитие выносливости")
            .addInstruction("Лягте на живот")
            .addInstruction("Поднимитесь на предплечьях и носках")
            .addInstruction("Держите тело прямо как доска");
            
        this.prototypes.jumping_jacks = new ExercisePrototype("Прыжки Джека", "cardio", 180, 2)
            .addMuscleGroup("Все тело")
            .addBenefit("Кардионагрузка")
            .addBenefit("Координация")
            .addBenefit("Сжигание калорий")
            .addInstruction("Стойте прямо")
            .addInstruction("Прыжком разведите ноги и поднимите руки")
            .addInstruction("Вернитесь в исходное положение");
            
        this.prototypes.downward_dog = new ExercisePrototype("Собака мордой вниз", "flexibility", 90, 2, ["Йога-коврик"])
            .addMuscleGroup("Задняя поверхность бедра")
            .addMuscleGroup("Плечи")
            .addMuscleGroup("Спина")
            .addBenefit("Растяжка всего тела")
            .addBenefit("Улучшение гибкости")
            .addBenefit("Снятие напряжения в спине")
            .addInstruction("Встаньте на четвереньки")
            .addInstruction("Поднимите таз вверх")
            .addInstruction("Держите спину прямой")
            .setVideo("https://example.com/downward-dog");
            
        console.log("🏭 Фабрика прототипов инициализирована с 5 базовыми упражнениями");
    }
    
    getPrototype(name) {
        const prototype = this.prototypes[name];
        if (!prototype) {
            console.log(`❌ Прототип "${name}" не найден`);
            return null;
        }
        return prototype;
    }
    
    createExercise(name, customId = null) {
        const prototype = this.getPrototype(name);
        if (!prototype) return null;
        
        return prototype.clone(customId);
    }
    
    createCustomExercise(baseName, customizations) {
        const exercise = this.createExercise(baseName);
        if (!exercise) return null;
        
        // Применяем кастомизации
        if (customizations.name) exercise.name = customizations.name;
        if (customizations.duration) exercise.duration = customizations.duration;
        if (customizations.difficulty) exercise.difficulty = customizations.difficulty;
        
        if (customizations.muscleGroups) {
            customizations.muscleGroups.forEach(muscle => exercise.addMuscleGroup(muscle));
        }
        
        if (customizations.equipment) {
            exercise.equipment = [...customizations.equipment];
        }
        
        if (customizations.benefits) {
            customizations.benefits.forEach(benefit => exercise.addBenefit(benefit));
        }
        
        if (customizations.videoUrl) {
            exercise.setVideo(customizations.videoUrl);
        }
        
        return exercise;
    }
    
    listAvailablePrototypes() {
        return Object.keys(this.prototypes).map(key => ({
            key,
            exercise: this.prototypes[key],
            info: this.prototypes[key].getInfo()
        }));
    }
    
    // Создание тренировки из нескольких клонированных упражнений
    createWorkoutFromPrototypes(exerciseNames, restBetween = 30) {
        const workout = {
            id: `WORKOUT-${Date.now().toString(36)}`,
            exercises: [],
            totalDuration: 0,
            difficulty: 0
        };
        
        exerciseNames.forEach((name, index) => {
            const exercise = this.createExercise(name, `${name.toUpperCase()}-${index + 1}`);
            if (exercise) {
                workout.exercises.push(exercise);
                workout.totalDuration += exercise.duration;
                workout.difficulty += exercise.difficulty;
                
                // Добавляем отдых между упражнениями (кроме последнего)
                if (index < exerciseNames.length - 1) {
                    workout.totalDuration += restBetween;
                }
            }
        });
        
        workout.averageDifficulty = (workout.difficulty / workout.exercises.length).toFixed(1);
        workout.totalDuration = Math.round(workout.totalDuration / 60); // в минутах
        
        return workout;
    }
}

// Демонстрационная функция
function demonstratePrototype() {
    console.group("🎯 Демонстрация паттерна ПРОТОТИП - Фитнес-версия");
    
    // Создаем фабрику прототипов
    const factory = new ExercisePrototypeFactory();
    
    console.log("📋 Доступные прототипы упражнений:");
    factory.listAvailablePrototypes().forEach(item => {
        console.log(`  • ${item.key}: ${item.exercise.name} (${item.info.category})`);
    });
    
    // Создаем упражнения из прототипов
    console.log("\n🏭 Клонирование прототипов:");
    
    const pushup1 = factory.createExercise("pushup", "PUSHUP-001");
    console.log(`  Отжимания 1: ${pushup1.exerciseId}`);
    
    const pushup2 = factory.createExercise("pushup", "PUSHUP-002");
    console.log(`  Отжимания 2: ${pushup2.exerciseId}`);
    
    // Кастомизация клонов
    console.log("\n🎨 Кастомизация клонов:");
    pushup2.setDifficulty(4);
    pushup2.addBenefit("Увеличенная нагрузка для продвинутых");
    pushup2.addInstruction("Используйте дополнительный вес для увеличения нагрузки");
    console.log(`  ${pushup2.name} модифицирован: сложность ${pushup2.difficulty}/5`);
    
    // Создание кастомного упражнения
    console.log("\n🔧 Создание кастомного упражнения:");
    const customSquat = factory.createCustomExercise("squat", {
        name: "Приседания с прыжком",
        duration: 60,
        difficulty: 4,
        muscleGroups: ["Квадрицепсы", "Ягодицы", "Икры"],
        equipment: ["Не требуется"],
        benefits: ["Взрывная сила", "Кардионагрузка", "Координация"],
        videoUrl: "https://example.com/jump-squats"
    });
    
    if (customSquat) {
        console.log(`  Кастомное упражнение: ${customSquat.name}`);
        console.log(`  Категория: ${customSquat.getCategoryName()}`);
        console.log(`  Польза: ${customSquat.benefits.slice(0, 2).join(', ')}`);
    }
    
    // Создание тренировки из прототипов
    console.log("\n🏋️ Создание тренировки из прототипов:");
    const workout = factory.createWorkoutFromPrototypes(
        ["pushup", "squat", "plank", "jumping_jacks", "downward_dog"],
        45 // отдых между упражнениями
    );
    
    console.log(`  Тренировка: ${workout.id}`);
    console.log(`  Упражнений: ${workout.exercises.length}`);
    console.log(`  Общая длительность: ${workout.totalDuration} мин`);
    console.log(`  Средняя сложность: ${workout.averageDifficulty}/5`);
    
    // Сравнение оригиналов и клонов
    console.log("\n🔍 Сравнение прототипа и клонов:");
    const original = factory.getPrototype("pushup");
    console.log(`  Оригинал ID: ${original.exerciseId}`);
    console.log(`  Клон 1 ID: ${pushup1.exerciseId}`);
    console.log(`  Оригинал === Клон 1: ${original === pushup1}`);
    console.log(`  Польза оригинала: ${original.benefits.length}`);
    console.log(`  Польза клона 1: ${pushup1.benefits.length}`);
    console.log(`  Польза клона 2: ${pushup2.benefits.length}`);
    console.log(`  Сложность оригинала: ${original.difficulty}`);
    console.log(`  Сложность клона 2: ${pushup2.difficulty}`);
    
    console.groupEnd();
    
    return {
        title: "🌀 Паттерн Прототип",
        description: "Создает новые объекты путем клонирования существующего объекта-прототипа. Позволяет создавать объекты с определенной конфигурацией без повторной инициализации.",
        realWorldExample: "База упражнений фитнес-приложения: вместо создания каждого упражнения с нуля, система клонирует базовые прототипы (отжимания, приседания, планка) и кастомизирует их для разных уровней и целей.",
        advantages: [
            "✓ Упрощает создание сложных объектов",
            "✓ Снижает затраты на инициализацию",
            "✓ Позволяет динамически добавлять/удалять свойства",
            "✓ Гибкость в создании вариаций объектов",
            "✓ Повышение производительности"
        ],
        codeExample: `// Создаем прототип упражнения
const pushupPrototype = new ExercisePrototype(...);

// Клонируем для создания вариантов
const beginnerPushup = pushupPrototype.clone();
const advancedPushup = pushupPrototype.clone();

// Кастомизируем каждый клон
beginnerPushup.setDifficulty(2);
advancedPushup.setDifficulty(5).addInstruction("С дополнительным весом");`,
        emoji: "🌀"
    };
}

// Экспорт для использования в HTML
window.PrototypePattern = {
    ExercisePrototype,
    ExercisePrototypeFactory,
    demonstratePrototype,
    
    init: function() {
        console.log("🌀 Паттерн Прототип инициализирован и готов к демонстрации");
        return demonstratePrototype();
    }
};