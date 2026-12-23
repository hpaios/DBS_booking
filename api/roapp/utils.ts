import { CAR_PICKED_UP_STATUS_ID_CZ, CAR_PICKED_UP_STATUS_ID_EN, CAR_PICKED_UP_STATUS_ID_RU, CAR_PICKED_UP_STATUS_ID_UA } from '../constants.js'

export function buildReminderMessage({
  reminderType,
  bookingAt,
  clientName,
  statusId,
}: {
  reminderType: string
  bookingAt: string
  clientName?: string | null
  statusId?: number | null
}): string {
  const formattedName = clientName
    ?.trim()
    .split(/\s+/)
    .map(
      word =>
        word.charAt(0).toUpperCase() +
        word.slice(1).toLowerCase()
    )
    .join(' ') || 'zákazníku'

  const date = new Date(bookingAt)

  const weekday = new Intl.DateTimeFormat('cs-CZ', {
    weekday: 'long',
    timeZone: 'Europe/Prague',
  }).format(date)

  const day = new Intl.DateTimeFormat('cs-CZ', {
    day: 'numeric',
    timeZone: 'Europe/Prague',
  })
    .format(date)
    .replace('.', '')

  const month = new Intl.DateTimeFormat('cs-CZ', {
    month: 'long',
    timeZone: 'Europe/Prague',
  }).format(date)

  const bookingDate = `${weekday}, ${day} ${month}`

  const bookingTime = date.toLocaleTimeString('cs-CZ', {
    timeZone: 'Europe/Prague',
    hour: '2-digit',
    minute: '2-digit',
  })

  const commonLines = [
    `🗓 Datum: ${bookingDate}`,
    `⏰ Čas: ${bookingTime}`,
    `📍 Adresa: Františka Kadlece 2441, 180 00 Praha 8`,
  ]

  switch (reminderType) {
    case '48h':
      return [
        `Dobrý den, ${formattedName}.`,
        `Rádi bychom Vám připomněli Vaši rezervaci v DBS Autoservis & Detailing.`,
        ...commonLines,
        `Těšíme se na Vaši návštěvu!`,
      ].join('\n')
  
    case '24h':
      return [
        `Dobrý den, ${formattedName}.`,
        `Vaše návštěva v DBS Autoservis & Detailing proběhne již zítra.`,
        ...commonLines,
        `Těšíme se na Vaši návštěvu!`,
      ].join('\n')
  
    case '12h':
      return [
        `Dobrý den, ${formattedName}.`,
        `Rádi bychom Vám připomněli Vaši rezervaci v DBS Autoservis & Detailing.`,
        ...commonLines,
        ``,
        `Pokud se Vaše plány změnily, informujte nás prosím na telefonním čísle +420 720 773 201.`,
        `Těšíme se na Vaši návštěvu!`,
      ].join('\n')
  
    case '2h':
      return [
        `Dobrý den, ${formattedName}.`,
        `Za 2 hodiny Vás očekáváme v DBS Autoservis & Detailing.`,
        ...commonLines,
        ``,
        `Pokud se Vaše plány změnily, informujte nás prosím na telefonním čísle +420 720 773 201.`,
        `Těšíme se na Vaši návštěvu!`,
      ].join('\n')

      case 'car_picked_up_2d': {

      switch (Number(statusId)) {
        case CAR_PICKED_UP_STATUS_ID_RU:
          return [
            `Здравствуйте! Спасибо, что заехали к нам в сервис. С машиной всё в порядке? Если нет, просто ответьте на это сообщение, и мы всё решим. Будем очень рады короткому отзыву в Google: https://g.page/r/CUICTF8R1LVfEAE/review. Команда DBS.`,
          ].join('\n')

        case CAR_PICKED_UP_STATUS_ID_UA:
          return [
            `Доброго дня! Дякуємо, що завітали до нашого сервісу. З авто все гаразд? Якщо ні, просто дайте відповідь на це повідомлення, і ми все вирішимо. Будемо дуже раді короткому відгуку в Google: https://g.page/r/CUICTF8R1LVfEAE/review. Команда DBS.`,
          ].join('\n')

        case CAR_PICKED_UP_STATUS_ID_EN:
          return [
            `Hello! Thank you for visiting our service. Is everything all right with your car? If not, just reply to this message and we'll sort it out. We'd really appreciate a short Google review: https://g.page/r/CUICTF8R1LVfEAE/review. DBS Team.`,
          ].join('\n')

        case CAR_PICKED_UP_STATUS_ID_CZ:
        default:
          return [
              `Dobrý den, děkujeme za návštěvu našeho servisu. 
              Je s vozem vše v pořádku? Pokud ne, stačí odpovědět na tuto zprávu a vše vyřešíme.
              Budeme moc rádi za krátké hodnocení na Googlu: https://g.page/r/CUICTF8R1LVfEAE/review. Tým DBS.`,
          ].join('\n')
      }
    }
  
    default:
      return [
        `Dobrý den, ${formattedName}.`,
        `Rádi bychom Vám připomněli Vaši rezervaci v DBS Autoservis & Detailing.`,
        ...commonLines,
        `Těšíme se na Vaši návštěvu!`,
      ].join('\n')
  }
}