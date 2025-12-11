// ============================================
// ПАТТЕРН СТРОИТЕЛЬ (BUILDER) - Фитнес-версия
// ============================================

console.log("🏗️ Паттерн Строитель загружен");

// Класс продукта - Тренировочная программа
class WorkoutProgram {
    constructor() {
        this.type = null; // 'cardio', 'strength', 'hiit', 'yoga', 'crossfit'
        this.name = null;
        this.duration = 0; // в минутах
        this.difficulty = 'beginner'; // beginner, intermediate, advanced
        this.exercises = [];
        this.equipment = [];
        this.goals = []; // weight_loss, muscle_gain, endurance, flexibility
        this.restPeriods = {};
        this.warmup = null;
        this.cooldown = null;
        this.caloriesEstimate = 0;
        this.createdDate = new Date().toLocaleDateString('ru-RU');
        this.trainer = null;
        this.description = '';
        this.programId = this.generateProgramId();
    }
    
    generateProgramId() {
        const timestamp = Date.now().toString(36);
        const random = Math.random().toString(36).substr(2, 4);
        return `WORKOUT-${timestamp}-${random}`.toUpperCase();
    }
    
    addExercise(name, sets, reps, duration) {
        this.exercises.push({
            name,
            sets: sets || 1,
            reps: reps || 0,
            duration: duration || 0, // в секундах
            completed: false
        });
        return this;
    }
    
    addEquipment(item) {
        if (!this.equipment.includes(item)) {
            this.equipment.push(item);
        }
        return this;
    }
    
    addGoal(goal) {
        if (!this.goals.includes(goal)) {
            this.goals.push(goal);
        }
        return this;
    }
    
    calculateCalories() {
        // Базовая оценка калорий в зависимости от типа тренировки
        let baseCalories = 0;
        const caloriesTable = {
            'cardio': 8, // калорий в минуту
            'strength': 5,
            'hiit': 10,
            'yoga': 3,
            'crossfit': 12,
            'pilates': 4
        };
        
        const caloriesPerMinute = caloriesTable[this.type] || 6;
        baseCalories = Math.round(caloriesPerMinute * this.duration);
        
        // Модификаторы сложности
        const difficultyModifiers = {
            'beginner': 0.8,
            'intermediate': 1.0,
            'advanced': 1.3
        };
        baseCalories *= (difficultyModifiers[this.difficulty] || 1.0);
        
        // Бонус за цели (например, похудение увеличивает расход)
        if (this.goals.includes('weight_loss')) {
            baseCalories *= 1.1;
        }
        
        // Учет количества упражнений
        const exerciseBonus = Math.min(this.exercises.length * 10, 100);
        baseCalories += exerciseBonus;
        
        this.caloriesEstimate = Math.round(baseCalories);
        return this.caloriesEstimate;
    }
    
    calculateTotalTime() {
        // Время тренировки = разминка + упражнения + отдых + заминка
        let totalTime = this.duration;
        
        // Добавляем время разминки и заминки
        if (this.warmup) totalTime += 5; // 5 минут на разминку
        if (this.cooldown) totalTime += 5; // 5 минут на заминку
        
        // Добавляем время между подходами (если есть)
        if (this.restPeriods.betweenSets) {
            const totalSets = this.exercises.reduce((sum, ex) => sum + (ex.sets || 1), 0);
            totalTime += Math.round((totalSets - this.exercises.length) * this.restPeriods.betweenSets / 60);
        }
        
        return totalTime;
    }
    
    getProgramDetails() {
        this.calculateCalories();
        const totalTime = this.calculateTotalTime();
        
        return {
            programId: this.programId,
            name: this.name || this.getTypeName(),
            type: this.getTypeName(),
            duration: `${this.duration} мин`,
            totalTime: `${totalTime} мин`,
            difficulty: this.getDifficultyName(),
            exercises: this.exercises.length,
            equipment: this.equipment.length > 0 ? this.equipment : ['Без оборудования'],
            goals: this.goals.length > 0 ? this.getGoalsNames() : ['Общее оздоровление'],
            calories: `${this.caloriesEstimate} ккал`,
            created: this.createdDate,
            trainer: this.trainer || 'Система',
            description: this.description || 'Персональная тренировочная программа'
        };
    }
    
    getTypeName() {
        const types = {
            'cardio': 'Кардио тренировка',
            'strength': 'Силовая тренировка',
            'hiit': 'ВИИТ (Высокоинтенсивный интервальный тренинг)',
            'yoga': 'Йога',
            'crossfit': 'Кроссфит',
            'pilates': 'Пилатес'
        };
        return types[this.type] || 'Тренировка';
    }
    
    getDifficultyName() {
        const difficulties = {
            'beginner': 'Начальный',
            'intermediate': 'Средний',
            'advanced': 'Продвинутый'
        };
        return difficulties[this.difficulty] || 'Не указана';
    }
    
    getGoalsNames() {
        const goalsMap = {
            'weight_loss': 'Похудение',
            'muscle_gain': 'Набор мышечной массы',
            'endurance': 'Развитие выносливости',
            'flexibility': 'Развитие гибкости',
            'strength': 'Развитие силы',
            'recovery': 'Восстановление'
        };
        return this.goals.map(goal => goalsMap[goal] || goal);
    }
    
    display() {
        const details = this.getProgramDetails();
        return [
            `🏋️ ${details.name} (${details.programId})`,
            `📊 Тип: ${details.type}, Сложность: ${details.difficulty}`,
            `⏱️ Длительность: ${details.duration} (общее время: ${details.totalTime})`,
            `🔥 Расход калорий: ${details.calories}`,
            `🎯 Цели: ${details.goals.join(', ')}`,
            `💪 Упражнений: ${details.exercises}`,
            `🛠️ Оборудование: ${details.equipment.join(', ')}`,
            `👨‍🏫 Тренер: ${details.trainer}`,
            `📅 Создано: ${details.created}`
        ];
    }
    
    toString() {
        const details = this.getProgramDetails();
        return `${details.name}: ${details.type}, ${details.duration}, ${details.calories} - ${details.difficulty} уровень`;
    }
}

// Базовый строитель тренировок
class WorkoutBuilder {
    constructor() {
        this.reset();
    }
    
    reset() {
        this.program = new WorkoutProgram();
        return this;
    }
    
    setType(type) {
        this.program.type = type;
        return this;
    }
    
    setName(name) {
        this.program.name = name;
        return this;
    }
    
    setDuration(minutes) {
        this.program.duration = minutes;
        return this;
    }
    
    setDifficulty(level) {
        this.program.difficulty = level;
        return this;
    }
    
    setTrainer(name) {
        this.program.trainer = name;
        return this;
    }
    
    setDescription(desc) {
        this.program.description = desc;
        return this;
    }
    
    addExercise(name, sets = 1, reps = 0, duration = 0) {
        this.program.addExercise(name, sets, reps, duration);
        return this;
    }
    
    addEquipment(item) {
        this.program.addEquipment(item);
        return this;
    }
    
    addGoal(goal) {
        this.program.addGoal(goal);
        return this;
    }
    
    setWarmup(minutes) {
        this.program.warmup = minutes;
        return this;
    }
    
    setCooldown(minutes) {
        this.program.cooldown = minutes;
        return this;
    }
    
    setRestPeriods(betweenSets, betweenExercises) {
        this.program.restPeriods = {
            betweenSets: betweenSets || 60, // секунды
            betweenExercises: betweenExercises || 90
        };
        return this;
    }
    
    build() {
        const program = this.program;
        this.reset();
        return program;
    }
}

// Специализированные строители
class CardioWorkoutBuilder extends WorkoutBuilder {
    constructor() {
        super();
        this.setType('cardio')
            .setName('Кардио-сессия')
            .setDuration(45)
            .setDifficulty('intermediate')
            .setTrainer('Анна Кардио')
            .addGoal('weight_loss')
            .addGoal('endurance')
            .setDescription('Интенсивная кардио тренировка для сжигания жира и развития выносливости');
    }
    
    addRunningExercises() {
        this.addExercise('Бег на дорожке', 1, 0, 1800) // 30 минут
            .addExercise('Спринты интервальные', 10, 0, 30)
            .addExercise('Бег на месте с высоким подниманием бедра', 3, 0, 60)
            .addEquipment('Беговая дорожка')
            .addEquipment('Спортивная обувь');
        return this;
    }
    
    addCyclingExercises() {
        this.addExercise('Велотренажер (умеренный темп)', 1, 0, 1200) // 20 минут
            .addExercise('Спринт на велосипеде', 8, 0, 45)
            .addExercise('Горный режим (сопротивление)', 5, 0, 120)
            .addEquipment('Велотренажер')
            .addEquipment('Велосипедный шлем');
        return this;
    }
}

class StrengthWorkoutBuilder extends WorkoutBuilder {
    constructor() {
        super();
        this.setType('strength')
            .setName('Силовая тренировка')
            .setDuration(60)
            .setDifficulty('intermediate')
            .setTrainer('Макс Силович')
            .addGoal('muscle_gain')
            .addGoal('strength')
            .setRestPeriods(90, 120)
            .setDescription('Комплексная силовая тренировка для набора мышечной массы и развития силы');
    }
    
    addUpperBodyExercises() {
        this.addExercise('Жим штанги лежа', 4, 10)
            .addExercise('Подтягивания', 4, 8)
            .addExercise('Жим гантелей сидя', 3, 12)
            .addExercise('Тяга верхнего блока', 3, 12)
            .addEquipment('Штанга')
            .addEquipment('Гантели')
            .addEquipment('Турник');
        return this;
    }
    
    addLowerBodyExercises() {
        this.addExercise('Приседания со штангой', 4, 8)
            .addExercise('Становая тяга', 3, 6)
            .addExercise('Выпады с гантелями', 3, 12)
            .addExercise('Подъем на носки стоя', 4, 15)
            .addEquipment('Стойка для приседаний')
            .addEquipment('Пояс для тяжелой атлетики');
        return this;
    }
}

class HIITWorkoutBuilder extends WorkoutBuilder {
    constructor() {
        super();
        this.setType('hiit')
            .setName('ВИИТ тренировка')
            .setDuration(20)
            .setDifficulty('advanced')
            .setTrainer('Оля Интенсив')
            .addGoal('weight_loss')
            .addGoal('endurance')
            .setRestPeriods(15, 30)
            .setDescription('Высокоинтенсивная интервальная тренировка для максимального сжигания калорий');
    }
    
    addBodyweightExercises() {
        this.addExercise('Бёрпи', 5, 10)
            .addExercise('Прыжки на скакалке', 5, 0, 60)
            .addExercise('Приседания с выпрыгиванием', 4, 15)
            .addExercise('Отжимания с хлопком', 4, 10)
            .addEquipment('Скакалка')
            .addEquipment('Коврик для фитнеса');
        return this;
    }
    
    addTabataProtocol() {
        this.addExercise('Спринт на месте', 8, 0, 20) // Табата: 20 сек работа, 10 сек отдых
            .addExercise('Альпинист', 8, 0, 20)
            .addExercise('Русские скручивания', 8, 0, 20)
            .addExercise('Планка с переходом', 8, 0, 20)
            .setRestPeriods(10, 60); // 10 сек между упражнениями, 60 между кругами
        return this;
    }
}

class YogaWorkoutBuilder extends WorkoutBuilder {
    constructor() {
        super();
        this.setType('yoga')
            .setName('Йога для начинающих')
            .setDuration(30)
            .setDifficulty('beginner')
            .setTrainer('Санда Ра')
            .addGoal('flexibility')
            .addGoal('recovery')
            .setWarmup(5)
            .setCooldown(5)
            .setDescription('Расслабляющая йога сессия для развития гибкости и снятия стресса');
    }
    
    addBasicPoses() {
        this.addExercise('Поза горы (Тадасана)', 1, 0, 60)
            .addExercise('Поза собаки мордой вниз (Адхо Мукха Шванасана)', 3, 0, 30)
            .addExercise('Поза воина I (Вирабхадрасана I)', 2, 0, 45)
            .addExercise('Поза ребенка (Баласана)', 1, 0, 90)
            .addEquipment('Йога-коврик')
            .addEquipment('Йога-блоки')
            .addEquipment('Ремень для йоги');
        return this;
    }
    
    addMeditation() {
        this.addExercise('Дыхательная практика (Пранаяма)', 1, 0, 300) // 5 минут
            .addExercise('Медитация сидя', 1, 0, 600) // 10 минут
            .addExercise('Шавасана (поза трупа)', 1, 0, 420) // 7 минут
            .setDescription('Йога сессия с акцентом на медитацию и дыхательные практики');
        return this;
    }
}

// Директор - управляет процессом сборки программ
class WorkoutDirector {
    constructor(builder) {
        this.builder = builder;
    }
    
    setBuilder(builder) {
        this.builder = builder;
        return this;
    }
    
    buildStandardWorkout() {
        return this.builder.build();
    }
    
    buildBeginnerCardio() {
        return this.builder
            .setDifficulty('beginner')
            .setDuration(30)
            .addRunningExercises()
            .addExercise('Ходьба на месте', 1, 0, 300) // 5 минут
            .addExercise('Подъемы коленей', 3, 0, 45)
            .build();
    }
    
    buildFullBodyStrength() {
        return this.builder
            .addUpperBodyExercises()
            .addLowerBodyExercises()
            .addExercise('Планка', 3, 0, 60)
            .addExercise('Скручивания', 4, 15)
            .setDuration(75)
            .build();
    }
    
    buildFatBurnHIIT() {
        return this.builder
            .addBodyweightExercises()
            .addTabataProtocol()
            .addExercise('Бег на месте с ускорением', 6, 0, 45)
            .addGoal('weight_loss')
            .setName('Экстремальное жиросжигание')
            .build();
    }
    
    buildMorningYoga() {
        return this.builder
            .addBasicPoses()
            .addMeditation()
            .setName('Утренняя йога для бодрости')
            .setDescription('Комплекс для пробуждения и настройки на день')
            .build();
    }
    
    buildCustomWorkout(customizations) {
        if (customizations.type) this.builder.setType(customizations.type);
        if (customizations.name) this.builder.setName(customizations.name);
        if (customizations.duration) this.builder.setDuration(customizations.duration);
        if (customizations.difficulty) this.builder.setDifficulty(customizations.difficulty);
        
        if (customizations.exercises) {
            customizations.exercises.forEach(ex => 
                this.builder.addExercise(ex.name, ex.sets, ex.reps, ex.duration));
        }
        
        if (customizations.equipment) {
            customizations.equipment.forEach(item => this.builder.addEquipment(item));
        }
        
        if (customizations.goals) {
            customizations.goals.forEach(goal => this.builder.addGoal(goal));
        }
        
        return this.builder.build();
    }
}

// Демонстрационная функция
function demonstrateBuilder() {
    console.group("🎯 Демонстрация паттерна СТРОИТЕЛЬ - Фитнес-версия");
    
    console.log("🏃 1. Строим кардио тренировку для начинающих:");
    const cardioBuilder = new CardioWorkoutBuilder();
    const cardioDirector = new WorkoutDirector(cardioBuilder);
    const cardioWorkout = cardioDirector.buildBeginnerCardio();
    
    console.log(`   ${cardioWorkout.toString()}`);
    console.log(`   Оборудование: ${cardioWorkout.equipment.join(', ')}`);
    
    console.log("\n💪 2. Строим полную силовую тренировку:");
    const strengthBuilder = new StrengthWorkoutBuilder();
    const strengthDirector = new WorkoutDirector(strengthBuilder);
    const strengthWorkout = strengthDirector.buildFullBodyStrength();
    
    console.log(`   ${strengthWorkout.toString()}`);
    console.log(`   Упражнений: ${strengthWorkout.exercises.length}`);
    console.log(`   Расход калорий: ${strengthWorkout.caloriesEstimate} ккал`);
    
    console.log("\n🔥 3. Строим ВИИТ тренировку для жиросжигания:");
    const hiitBuilder = new HIITWorkoutBuilder();
    const hiitDirector = new WorkoutDirector(hiitBuilder);
    const hiitWorkout = hiitDirector.buildFatBurnHIIT();
    
    console.log(`   ${hiitWorkout.toString()}`);
    console.log(`   Цели: ${hiitWorkout.goals.join(', ')}`);
    console.log(`   Общее время: ${hiitWorkout.calculateTotalTime()} мин`);
    
    console.log("\n🧘 4. Строим утреннюю йога сессию:");
    const yogaBuilder = new YogaWorkoutBuilder();
    const yogaDirector = new WorkoutDirector(yogaBuilder);
    const yogaWorkout = yogaDirector.buildMorningYoga();
    
    console.log(`   ${yogaWorkout.toString()}`);
    console.log(`   Тренер: ${yogaWorkout.trainer}`);
    console.log(`   Описание: ${yogaWorkout.description}`);
    
    console.log("\n🎨 5. Кастомная программа на заказ:");
    const customBuilder = new WorkoutBuilder();
    const customDirector = new WorkoutDirector(customBuilder);
    
    const customWorkout = customDirector.buildCustomWorkout({
        type: 'crossfit',
        name: 'Персональный кроссфит',
        duration: 50,
        difficulty: 'advanced',
        exercises: [
            { name: 'Становая тяга', sets: 5, reps: 5 },
            { name: 'Подтягивания киппингом', sets: 4, reps: 12 },
            { name: 'Толкание гири', sets: 3, reps: 15 },
            { name: 'Гребной тренажер', sets: 1, duration: 600 }
        ],
        equipment: ['Гири', 'Гребной тренажер', 'Пояс для тяжелой атлетики'],
        goals: ['strength', 'endurance']
    });
    
    console.log(`   ${customWorkout.toString()}`);
    console.log(`   ID программы: ${customWorkout.programId}`);
    console.log(`   Дата создания: ${customWorkout.createdDate}`);
    
    console.log("\n📊 Сводка по всем программам:");
    const allWorkouts = [cardioWorkout, strengthWorkout, hiitWorkout, yogaWorkout, customWorkout];
    allWorkouts.forEach((workout, index) => {
        const details = workout.getProgramDetails();
        console.log(`   ${index + 1}. ${details.name}: ${details.duration}, ${details.calories}, ${details.difficulty}`);
    });
    
    const totalCalories = allWorkouts.reduce((sum, workout) => sum + workout.caloriesEstimate, 0);
    const totalTime = allWorkouts.reduce((sum, workout) => sum + workout.calculateTotalTime(), 0);
    console.log(`\n🔥 Общий расход калорий: ${totalCalories} ккал`);
    console.log(`⏱️ Общее время тренировок: ${totalTime} мин (${(totalTime/60).toFixed(1)} ч)`);
    
    console.groupEnd();
    
    return {
        title: "🏗️ Паттерн Строитель",
        description: "Позволяет создавать сложные объекты пошагово, используя один и тот же процесс конструирования для получения различных представлений объектов. Отделяет конструирование сложного объекта от его представления.",
        realWorldExample: "Конструктор тренировок в фитнес-приложении. Пользователь выбирает: тип тренировки → длительность → сложность → упражнения → оборудование → цели. Каждый шаг добавляет характеристики к конечной программе.",
        advantages: [
            "✓ Пошаговое создание сложных объектов",
            "✓ Один и тот же код может создавать разные объекты",
            "✓ Изоляция кода сборки от бизнес-логики",
            "✓ Полный контроль над процессом конструирования",
            "✓ Легко добавлять новые варианты конфигурации"
        ],
        codeExample: `// Пример использования паттерна Строитель
const builder = new CardioWorkoutBuilder();
const workout = builder
    .setDuration(40)
    .setDifficulty('intermediate')
    .addExercise('Бег', 1, 0, 1800)
    .addEquipment('Беговая дорожка')
    .addGoal('weight_loss')
    .build();

console.log(workout.getProgramDetails());`,
        emoji: "🏗️"
    };
}

// Экспорт для использования в HTML
window.BuilderPattern = {
    WorkoutProgram,
    WorkoutBuilder,
    CardioWorkoutBuilder,
    StrengthWorkoutBuilder,
    HIITWorkoutBuilder,
    YogaWorkoutBuilder,
    WorkoutDirector,
    demonstrateBuilder,
    
    init: function() {
        console.log("🏗️ Паттерн Строитель инициализирован и готов к демонстрации");
        return demonstrateBuilder();
    }
};