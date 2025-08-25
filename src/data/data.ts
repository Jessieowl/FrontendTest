import type { SurveyPage } from "../types/data";

export const surveyPages: SurveyPage[] = [
  {
    id: '1',
    question: {
      id: 'q1',
      title: 'Скажите, пожалуйста, как часто вы покупаете шоколадные батончики / молочный шоколад / шоколадные конфеты?',
      type: 'single',
      options: [
        { id: 'a1', text: 'Раз в неделю и чаще' },
        { id: 'a2', text: 'Раз в 2-3 недели' },
        { id: 'a3', text: 'Раз в месяц' },
        { id: 'a4', text: 'Раз в 2-3 месяца' },
        { id: 'a5', text: 'Раз в 4-6 месяцев' },
        { id: 'a6', text: '1-2 раза в год' },
        { id: 'a7', text: 'Реже чем раз в год' },
        { id: 'a8', text: 'Затрудняюсь ответить / Не помню'},
      ],
      required: true,
    },
  },
  {
    id: '2',
    question: {
      id: 'q2',
      title: 'Какие из следующих видов шоколада вам нравятся больше всего?',
      type: 'multiple',
      options: [
        { id: 'b1', text: 'Молочный шоколад' },
        { id: 'b2', text: 'Белый шоколад' },
        { id: 'b3', text: 'Тёмный шоколад' },
        { id: 'b4', text: 'Шоколад с орехами' },
        { id: 'b5', text: 'Шоколад с фруктами' },
        { id: 'b6', text: 'Шоколад с карамелью' },
        { id: 'b7', text: 'Ни один не нравится' ,exclusive: true},
      ],
      required: true,
    },
  },
  {
    id: '3',
    question: {
      id: 'q3',
      title: 'Где вы чаще всего покупаете шоколад?',
      type: 'single',
      options: [
        { id: 'c1', text: 'В супермаркете' },
        { id: 'c2', text: 'В магазине у дома' },
        { id: 'c3', text: 'В интернете' },
        { id: 'c4', text: 'В кондитерских' },
        { id: 'c5', text: 'Получаю в качестве подарка' },
        { id: 'c6', text: 'Затрудняюсь ответить' },
      ],
      required: true,
    },
  },
  {
    id: '4',
    question: {
      id: 'q4',
      title: 'Что для вас важнее при выборе шоколада?',
      type: 'multiple',
      options: [
        { id: 'd1', text: 'Цена' },
        { id: 'd2', text: 'Бренд' },
        { id: 'd3', text: 'Качество какао' },
        { id: 'd4', text: 'Состав (без сахара, без ГМО)' },
        { id: 'd5', text: 'Упаковка' },
        { id: 'd6', text: 'Реклама' },
        { id: 'd7', text: 'Советы друзей' },
      ],
      required: true,
    },
  },
  {
    id: '5',
    question: {
      id: 'q5',
      title: 'Считаете ли вы шоколад полезным продуктом?',
      type: 'single',
      options: [
        { id: 'e1', text: 'Да, он улучшает настроение' },
        { id: 'e2', text: 'Да, содержит антиоксиданты' },
        { id: 'e3', text: 'Нет, это просто сладость' },
        { id: 'e4', text: 'Зависит от вида шоколада' },
        { id: 'e5', text: 'Не задумывался(лась)'  },
      ],
      required: false,
    },
  },
  {
    id: '6',
    question: {
      id: 'q6',
      title: 'Какие марки шоколада Вы покупаете чаще всего?',
      type: 'multiple',
      options: [
        { id: 'f1', text: 'Алёнка' },
        { id: 'f2', text: 'Красный Октябрь' },
        { id: 'f3', text: 'Milka' },
        { id: 'f4', text: 'Nestlé' },
        { id: 'f5', text: 'Lindt' },
        { id: 'f6', text: 'Snickers / Twix (в батончиках)' },
        { id: 'f7', text: 'Не покупаю конкретные марки', exclusive: true },
        { id: 'f8', text: 'Затрудняюсь ответить',exclusive: true },
      ],
      required: false,
    },
  },
];