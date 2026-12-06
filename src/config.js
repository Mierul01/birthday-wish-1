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
    'Semoga panjang umur, dimurahkan rezeki, dikurniakan kesihatan yang baik dan sentiasa berada dalam rahmat serta lindungan Allah SWT.',
    'Semoga segala urusan dipermudahkan, setiap impian tercapai dan segala doa yang baik dimakbulkan. Semoga menjadi anak yang solehah, membanggakan Mama dan Abah serta berjaya di dunia dan akhirat.',
    'Semoga dengan bertambahnya usia, buatkan diri menjadi semakin rajin tanpa mengeluh, semakin sabar tanpa mudah marah, semakin matang dalam setiap tindakan dan semakin rajin bangun awal pagi tanpa perlu dikejutkan berkali-kali.',
    'May Allah bless every step of your journey and fill your heart with endless happiness. Enjoy your special day, keep smiling and always take good care of yourself. Be happyy! 🎉💐',
  ],
}
