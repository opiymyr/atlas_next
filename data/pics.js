
const pics = {
  home: '/images/homee.jpg', 

  germany: '/images/germany.jpg',
  berlin: '/images/berlin.jpg',
  munich: '/images/munich.jpg',
  frankfurt: '/images/frankfurt.jpg',

  france: '/images/france.jpg',
  paris: '/images/paris.jpg',
  lyon: '/images/lyon.jpg',
  marseille: '/images/marseille.jpg',

  japan: '/images/japan.jpg',
  tokyo: '/images/tokyo.jpg',
  kyoto: '/images/kyoto.jpg',
  osaka: '/images/osaka.jpg',
};

export function bg(id) {
  return { backgroundImage: `linear-gradient(#0b1b3f33, #0b1b3f99), url("${pics[id]}")` };
}
