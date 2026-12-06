// Edit these to personalise the card.
// The name can also come from the link: ?name=Aisyah&age=12
const params = new URLSearchParams(window.location.search)

export const card = {
  name: params.get('name') || 'Ain Aleesya',
  age: params.get('age') || '',
  from: params.get('from') || 'Abang Long',
  // Heading at the top of the note inside the card.
  title: 'Sanah Helwahh',
  hearts: '🤍❤️',
  wishes: [
    'Semoga panjang umur, murah rezeki, sihat selalu dan sentiasa dalam rahmat serta lindungan Allah SWT.',
    'Semoga dipermudahkan segala urusan, tercapai setiap impian dan menjadi anak solehah yang membanggakan Mama dan Abah.',
    'Semoga makin rajin, sabar dan matang, dan bangun pagi tanpa perlu dikejutkan berkali-kali.',
    'Enjoy your special day and keep smiling. Be happyy! 🎉💐',
  ],
}
