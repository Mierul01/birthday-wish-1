// Edit these to personalise the card.
// The name can also come from the link: ?name=Aisyah&age=12
const params = new URLSearchParams(window.location.search)

export const card = {
  name: params.get('name') || 'Adik',
  age: params.get('age') || '',
  from: params.get('from') || 'Abang',
  wishes: [
    'Semoga hari ini penuh dengan gelak tawa, kek yang sedap dan orang yang sayang kamu.',
    'You are growing up so fast, but you will always be my little sister. Stay kind, stay brave, and never stop being you.',
    'May every wish you make tonight come true, one by one.',
  ],
}
