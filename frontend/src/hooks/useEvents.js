import { useState, useEffect } from 'react';

export const useEvents = () => {
  const [events, setEvents] = useState([]);

  // Загрузка из localStorage при запуске
  useEffect(() => {
    const stored = localStorage.getItem('veasier_events');
    if (stored) {
      setEvents(JSON.parse(stored));
    } else {
      // Демо-данные
      const demos = getDemoEvents();
      setEvents(demos);
      localStorage.setItem('veasier_events', JSON.stringify(demos));
    }
  }, []);

  // Сохранение в localStorage
  const saveEvents = (newEvents) => {
    localStorage.setItem('veasier_events', JSON.stringify(newEvents));
    setEvents(newEvents);
  };

  // Создание мероприятия
  const createEvent = (eventData) => {
    const newEvent = {
      ...eventData,
      id: `ev_${Date.now()}`,
      status: 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    saveEvents([newEvent, ...events]);
    return newEvent;
  };

  // Обновление мероприятия
  const updateEvent = (id, updates) => {
    const updated = events.map(e => 
      e.id === id ? { ...e, ...updates, updatedAt: new Date().toISOString() } : e
    );
    saveEvents(updated);
  };

  // Удаление мероприятия
  const deleteEvent = (id) => {
    saveEvents(events.filter(e => e.id !== id));
  };

  // Получение мероприятия по ID
  const getEventById = (id) => {
    return events.find(e => e.id === id);
  };

  return {
    events,
    createEvent,
    updateEvent,
    deleteEvent,
    getEventById,
  };
};

// Демо-данные для первого запуска
const getDemoEvents = () => {
  return [
    {
      id: 'ev_demo_1',
      name: 'Закупка стройматериалов',
      date: '2026-05-15',
      customer: 'ООО СтройИнвест',
      description: 'Закупка стройматериалов для ремонта офиса',
      suppliers: [
        {
          id: 1,
          name: 'ООО Премьер',
          categories: ['стройматериалы'],
          delivery: '2-3 дня',
          estimateAmount: 150000,
          comment: 'Предоплата 30%'
        }
      ],
      estimate: {
        total: 150000,
        items: [{ name: 'ООО Премьер', amount: 150000, comment: 'Предоплата 30%' }],
        createdAt: new Date().toISOString()
      },
      status: 'completed',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'ev_demo_2',
      name: 'Электрооборудование для склада',
      date: '2026-06-01',
      customer: 'ООО ЛогистикЦентр',
      description: 'Закупка электротехники и кабельной продукции',
      suppliers: [
        {
          id: 2,
          name: 'АО ТехноПром',
          categories: ['электротехника'],
          delivery: '2-3 дня',
          estimateAmount: 300000,
          comment: 'Отсрочка 14 дней'
        }
      ],
      estimate: {
        total: 300000,
        items: [{ name: 'АО ТехноПром', amount: 300000, comment: 'Отсрочка 14 дней' }],
        createdAt: new Date().toISOString()
      },
      status: 'completed',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ];
};