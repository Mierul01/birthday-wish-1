// Edit these to personalise the card.
// The name can also come from the link: ?name=Aisyah&age=12
const params = new URLSearchParams(window.location.search)

export const card = {
  name: params.get('name') || 'Ain Aleesya',
  age: params.get('age') || '',
  from: params.get('from') || 'Abang Long',
  // Heading at the top of the note inside the card.
  title: 'Sanah Helwahh',
  // Line under the heading. Leave empty to show "To <name>".
  to: 'to my little sister!',
  hearts: '',
  wishes: [
    'May Allah bless you with a long life, abundant blessings, good health and His endless protection. May everything you do be made easier, all your dreams come true, and happiness follow you wherever you go. May you grow into a righteous daughter, make Mama and Abah proud, and achieve success in this world and the Hereafter.',
    'No matter how much you grow, you will always be our little sister. Jangan lupa doakan semoga Abang Long sentiasa dimurahkan rezeki supaya boleh belanja makan sedap-sedap, belikan macam-macam dan tunaikan wishlistmu wahaii adik. May Allah always protect you and bless you with a beautiful life ahead. Much love!',
  ],
}
