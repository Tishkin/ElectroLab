import data from './course-data.json';
export const stages = ['Основы электричества','Радиокомпоненты','Измерения и схемы','Основы пайки','Пайка микросхем','Диагностика плат','Микроконтроллеры','Проектирование PCB'] as const;
export const labNames = {ohm:'Закон Ома',divider:'Делитель напряжения',led:'Светодиод',rc:'Заряд конденсатора',pwm:'PWM-сигнал',fault:'Диагностика LED-цепи',joint:'Дефекты пайки',packages:'Корпуса микросхем'} as const;
export type LabKind = keyof typeof labNames;
export type Question = [prompt: string, options: string[], correct: number, explanation: string];
export interface Lesson {stage:number; title:string; time:number; goal:string; body:string[]; example:string; practice:string; check:string[]; qs:Question[]; ref:string; diagram:LabKind|null}
export const lessons = data as Lesson[];
export const examQuestions = lessons.map((l,i)=>l.qs[i%l.qs.length]);
export const questionCount = lessons.reduce((n,l)=>n+l.qs.length,0);
export const kitGroups = [
 ['Сначала — без пайки',['Изолированный источник 5 В с ограничением тока','Мультиметр с защищёнными входами и инструкцией','Макетная плата и перемычки','Резисторы 220 Ом, 330 Ом, 680 Ом, 1 кОм, 10 кОм','LED, диоды, кнопки, конденсаторы 100 нФ / 100 мкФ']],
 ['Паяльная мастерская',['Паяльная станция с регулировкой температуры и подставкой','Припой для электроники и совместимый флюс','Локальная вытяжка дыма, очки, термостойкий коврик','Пинцет, бокорезы, оплётка, отсос','Тренировочные THT и SMD-платы']],
 ['После базового курса',['Паяльный фен, термопара и подходящие держатели','Увеличение или микроскоп, ESD-коврик и браслет','ESP32, датчик I²C и OLED-дисплей','Логический анализатор; осциллограф по необходимости']]
] as const;
export const resources = [['All About Circuits — учебник (EN)','https://www.allaboutcircuits.com/textbook/'],['SparkFun — ручная пайка (EN)','https://learn.sparkfun.com/tutorials/how-to-solder-through-hole-soldering/all'],['HSE — риски дыма флюса (EN)','https://www.hse.gov.uk/asthma/solderers.htm'],['KiCad — документация','https://docs.kicad.org/'],['Wokwi — симулятор','https://wokwi.com/'],['CircuitJS — симулятор цепей','https://www.falstad.com/circuit/']] as const;
