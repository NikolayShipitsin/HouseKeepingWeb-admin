export const ru = {
  locale: 'ru',
  back: 'Назад',
  retry: 'Повторить',
  refresh: 'Обновить',
  loading: 'Загрузка',
  language: 'Язык',
  logout: 'Выйти',

  errorOffline: 'Нет связи с сервером. Проверьте интернет и попробуйте ещё раз.',
  errorServer: 'Что-то пошло не так. Попробуйте ещё раз.',

  loginTitle: 'Вход',
  loginSub: 'Номер телефона и пароль, указанные при регистрации',
  phone: 'Номер телефона',
  password: 'Пароль',
  loginGo: 'Войти',
  noAccount: 'Нет аккаунта?',
  register: 'Зарегистрироваться',
  errorPhone: 'Проверьте номер: например, +995 555 12 34 56',
  errorPassword: 'Пароль не короче 6 символов',
  errorCredentials: 'Неверный номер или пароль',

  registerTitle: 'Регистрация',
  registerSub: 'Один аккаунт для всех отелей. Работать горничной или администратором вас пригласит отель.',
  firstName: 'Имя',
  lastName: 'Фамилия',
  phoneHint: 'По этому номеру администратор найдёт вас',
  email: 'Email (необязательно)',
  registerGo: 'Создать аккаунт',
  errorName: 'Укажите имя и фамилию',
  errorEmail: 'Проверьте email или оставьте поле пустым',
  errorTaken: 'Этот номер или email уже зарегистрирован',

  waitingTitle: 'Вы пока не привязаны к отелю',
  waitingText: 'Назовите администратору отеля свой номер. Он добавит вас администратором, и отель появится здесь.',
  waitingPhone: 'Ваш номер для администратора',
  waitingAuto: 'Приложение само проверяет привязку раз в минуту.',

  placesTitle: 'Где вы сегодня работаете?',
  placesSub: 'Один аккаунт, разные отели',
  hintAdmin: 'Админка удобнее с компьютера.',
  goAdmin: 'Открыть админку',
  morePlaces: (n: number) => {
    const form = new Intl.PluralRules('ru').select(n)
    return `ещё ${n} ${form === 'one' ? 'место' : form === 'few' ? 'места' : 'мест'} работы`
  },
  otherPlace: 'Выбрать другое место работы',
  notInHotel: 'Вы больше не работаете в этом отеле',

  emptyChecklist: 'В этом чек-листе пока нет пунктов',

  layouts: { STUDIO: 'Студия', '1BR': '1 спальня', '2BR': '2 спальни', '3BR': '3 спальни' } as Record<string, string>,
  roomTypes: {
    BEDROOM: 'Спальня', LIVING: 'Гостиная', KITCHEN: 'Кухня', BATHROOM: 'Санузел',
    HALLWAY: 'Прихожая', BALCONY: 'Балкон', OTHER: 'Другое',
  } as Record<string, string>,
}

export type Messages = typeof ru
