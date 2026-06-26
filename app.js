const { createApp } = Vue;

// Each idea: { emoji, text, category }
// Categories are kid-friendly for a 12-year-old: anime, animals, fantasy, mashup, scene, funny.
const IDEAS = [
  // 🌸 Anime
  { emoji: '🗡️', text: 'A young anime hero holding a glowing sword', category: 'anime' },
  { emoji: '🌸', text: 'An anime character with cherry blossoms in their hair', category: 'anime' },
  { emoji: '🐱', text: 'A cute chibi cat-girl with big sparkly eyes', category: 'anime' },
  { emoji: '⚡', text: 'An anime ninja dashing with lightning trails', category: 'anime' },
  { emoji: '🤖', text: 'A giant anime mecha robot in a battle pose', category: 'anime' },
  { emoji: '🎒', text: 'An anime student running late with toast in their mouth', category: 'anime' },
  { emoji: '🔥', text: 'A fire-breathing anime warrior with a flowing cape', category: 'anime' },
  { emoji: '🌙', text: 'A magical girl transforming under the moonlight', category: 'anime' },
  { emoji: '🐉', text: 'An anime kid riding a friendly cloud dragon', category: 'anime' },
  { emoji: '⚔️', text: 'Two anime rivals about to start an epic duel', category: 'anime' },

  // 🐾 Animals
  { emoji: '🦊', text: 'A clever fox curled up with its fluffy tail', category: 'animals' },
  { emoji: '🐼', text: 'A panda munching on bamboo while sitting in a tree', category: 'animals' },
  { emoji: '🦉', text: 'A wise owl wearing tiny round glasses', category: 'animals' },
  { emoji: '🐢', text: 'A turtle with a city built on its shell', category: 'animals' },
  { emoji: '🦁', text: 'A lion with a mane made of leaves', category: 'animals' },
  { emoji: '🐙', text: 'An octopus juggling colorful seashells', category: 'animals' },
  { emoji: '🦋', text: 'A butterfly with stained-glass wings', category: 'animals' },
  { emoji: '🐺', text: 'A wolf howling at a sky full of stars', category: 'animals' },
  { emoji: '🦔', text: 'A hedgehog rolled into a ball of autumn leaves', category: 'animals' },
  { emoji: '🐠', text: 'A tropical fish swimming through a coral castle', category: 'animals' },

  // 🐉 Fantasy
  { emoji: '🐲', text: 'A baby dragon learning to breathe its first flame', category: 'fantasy' },
  { emoji: '🦄', text: 'A unicorn with a rainbow waterfall mane', category: 'fantasy' },
  { emoji: '🧙', text: 'A wizard brewing glowing potions in a cozy tower', category: 'fantasy' },
  { emoji: '🏰', text: 'A floating castle held up by giant balloons', category: 'fantasy' },
  { emoji: '🧝', text: 'An elf archer perched in a giant ancient tree', category: 'fantasy' },
  { emoji: '🔮', text: 'A crystal ball showing a tiny hidden world', category: 'fantasy' },
  { emoji: '🧚', text: 'A fairy lighting up lanterns in a dark forest', category: 'fantasy' },
  { emoji: '🗺️', text: 'A treasure map leading to a glowing cave', category: 'fantasy' },
  { emoji: '🐦‍🔥', text: 'A phoenix rising from sparkling embers', category: 'fantasy' },
  { emoji: '🍄', text: 'A village built inside giant glowing mushrooms', category: 'fantasy' },

  // 🤪 Mashups (mix two things)
  { emoji: '🦈', text: 'A shark wearing a superhero cape', category: 'mashup' },
  { emoji: '🐉', text: 'An anime-style dragon with neon armor', category: 'mashup' },
  { emoji: '🤖', text: 'A robot dog with rocket-boosters for paws', category: 'mashup' },
  { emoji: '🐱', text: 'A ninja cat sneaking across rooftops', category: 'mashup' },
  { emoji: '🦕', text: 'A dinosaur skateboarding through a city', category: 'mashup' },
  { emoji: '🐧', text: 'A penguin astronaut planting a flag on the moon', category: 'mashup' },
  { emoji: '🦖', text: 'A T-rex chef flipping pancakes', category: 'mashup' },
  { emoji: '🐢', text: 'A samurai turtle with bamboo armor', category: 'mashup' },
  { emoji: '🦊', text: 'A fox pilot flying a paper airplane', category: 'mashup' },
  { emoji: '🐙', text: 'An octopus DJ spinning records with all eight arms', category: 'mashup' },

  // 🏞️ Scenes
  { emoji: '🌋', text: 'A secret base hidden inside a sleeping volcano', category: 'scene' },
  { emoji: '🌌', text: 'A camping tent under a glowing galaxy sky', category: 'scene' },
  { emoji: '🏝️', text: 'A tiny island with a single palm tree and a swing', category: 'scene' },
  { emoji: '🚀', text: 'A spaceship landing on a candy-colored planet', category: 'scene' },
  { emoji: '🌊', text: 'An underwater city glowing with neon lights', category: 'scene' },
  { emoji: '🏙️', text: 'A futuristic city with flying cars and skybridges', category: 'scene' },
  { emoji: '🌲', text: 'A treehouse fort connected by rope bridges', category: 'scene' },
  { emoji: '❄️', text: 'A cozy cabin during a magical snowstorm', category: 'scene' },
  { emoji: '🎡', text: 'An amusement park floating in the clouds', category: 'scene' },
  { emoji: '🏜️', text: 'A robot exploring ancient desert ruins', category: 'scene' },

  // 🌟 Anime Stars (famous characters — great fan-art practice!)
  // For these, the prompt text is built as "<name> <random action>" and
  // `ref` is used to look up reference images with a safe image search.
  { emoji: '⚡', name: 'Pikachu', ref: 'Pikachu Pokémon', category: 'characters' },
  { emoji: '🦊', name: 'Naruto', ref: 'Naruto Uzumaki anime', category: 'characters' },
  { emoji: '💥', name: 'Goku', ref: 'Goku Dragon Ball anime', category: 'characters' },
  { emoji: '🌳', name: 'Totoro', ref: 'Totoro My Neighbor Totoro', category: 'characters' },
  { emoji: '🏴‍☠️', name: 'Luffy', ref: 'Monkey D Luffy One Piece', category: 'characters' },
  { emoji: '🗡️', name: 'Tanjiro', ref: 'Tanjiro Demon Slayer anime', category: 'characters' },
  { emoji: '🦸', name: 'Deku', ref: 'Deku Izuku My Hero Academia', category: 'characters' },
  { emoji: '🌙', name: 'Sailor Moon', ref: 'Sailor Moon anime', category: 'characters' },
  { emoji: '🐱', name: 'Jiji the cat', ref: 'Jiji cat Kikis Delivery Service', category: 'characters' },
  { emoji: '🔵', name: 'Doraemon', ref: 'Doraemon anime', category: 'characters' },
  { emoji: '🐲', name: 'Charizard', ref: 'Charizard Pokémon', category: 'characters' },
  { emoji: '🌟', name: 'Eevee', ref: 'Eevee Pokémon', category: 'characters' },
  { emoji: '🤖', name: 'Astro Boy', ref: 'Astro Boy anime', category: 'characters' },
  { emoji: '🍥', name: 'Jigglypuff', ref: 'Jigglypuff Pokémon', category: 'characters' },
  { emoji: '🐭', name: 'Calcifer', ref: 'Calcifer Howls Moving Castle', category: 'characters' },
  { emoji: '🧑‍🦳', name: 'Gojo', ref: 'Satoru Gojo Jujutsu Kaisen', category: 'characters' },
  { emoji: '👦', name: 'Gohan', ref: 'Gohan Dragon Ball anime', category: 'characters' },
  { emoji: '🤖', name: 'Gundam Mech', ref: 'Gundam anime', category: 'characters' },
  { emoji: '🧙', name: 'Geto', ref: 'Suguru Geto Jujutsu Kaisen', category: 'characters' },
  { emoji: '🗡️', name: 'Samurai Jack', ref: 'Samurai Jack cartoon', category: 'characters' },
  { emoji: '🥋', name: 'Ryu', ref: 'Ryu Street Fighter', category: 'characters' },
  { emoji: '🤖', name: 'Megaman', ref: 'Megaman video game', category: 'characters' },

  // 😂 Funny / Silly
  { emoji: '🍕', text: 'A slice of pizza riding a skateboard', category: 'funny' },
  { emoji: '🥑', text: 'An avocado superhero saving the day', category: 'funny' },
  { emoji: '🐌', text: 'A snail with a rocket strapped to its shell', category: 'funny' },
  { emoji: '🧦', text: 'A monster made entirely of lost socks', category: 'funny' },
  { emoji: '🍩', text: 'A donut planet with sprinkle mountains', category: 'funny' },
  { emoji: '🐸', text: 'A frog rock star singing into a microphone', category: 'funny' },
  { emoji: '🥪', text: 'A sandwich with tiny arms doing karate', category: 'funny' },
  { emoji: '👾', text: 'A goofy alien trying to eat ice cream for the first time', category: 'funny' },
  { emoji: '🦷', text: 'A grumpy tooth running from a toothbrush', category: 'funny' },
  { emoji: '🐔', text: 'A chicken knight defending a castle made of eggs', category: 'funny' },
];

// Random actions/poses to pair with a famous character, e.g. "Naruto kicking at an enemy".
const ACTIONS = [
  'kicking at an enemy',
  'striking a cool action pose',
  'jumping high into the air',
  'ready for an epic battle',
  'doing a happy victory dance',
  'eating a giant bowl of ramen',
  'running through the pouring rain',
  'laughing with a big grin',
  'casting a powerful special move',
  'waving hello to a friend',
  'relaxing under a cherry blossom tree',
  'flying through fluffy clouds',
  'blocking an attack with a shield',
  'celebrating after winning a match',
  'sneaking around super quietly',
  'striking a heroic landing pose',
  'sharing a snack with a sidekick',
  'charging up for a big finish',
];

const CATEGORIES = [
  { id: 'all', label: 'Surprise Me', emoji: '🎲' },
  { id: 'anime', label: 'Anime', emoji: '🌸' },
  { id: 'characters', label: 'Anime Stars', emoji: '🌟' },
  { id: 'animals', label: 'Animals', emoji: '🐾' },
  { id: 'fantasy', label: 'Fantasy', emoji: '🐉' },
  { id: 'mashup', label: 'Mashups', emoji: '🤪' },
  { id: 'scene', label: 'Scenes', emoji: '🏞️' },
  { id: 'funny', label: 'Funny', emoji: '😂' },
];

createApp({
  data() {
    return {
      categories: CATEGORIES,
      activeCategory: 'all',
      currentIdea: null,
      history: [],
      isAnimating: false,
      lastPick: null,
    };
  },
  methods: {
    categoryLabel(id) {
      const cat = CATEGORIES.find((c) => c.id === id);
      return cat ? cat.label : id;
    },
    setCategory(id) {
      this.activeCategory = id;
    },
    // Builds a kid-safe image search link so he can find reference pictures.
    refSearchUrl(ref) {
      const query = encodeURIComponent(`${ref} anime character art`);
      // kp=1 turns on DuckDuckGo strict safe search; iax/ia=images opens the image tab.
      return `https://duckduckgo.com/?q=${query}&iax=images&ia=images&kp=1`;
    },
    pickRandom() {
      const pool =
        this.activeCategory === 'all'
          ? IDEAS
          : IDEAS.filter((i) => i.category === this.activeCategory);

      // Avoid repeating the same idea twice in a row when possible.
      let choice;
      do {
        choice = pool[Math.floor(Math.random() * pool.length)];
      } while (pool.length > 1 && choice === this.lastPick);
      this.lastPick = choice;

      // Famous characters get a random action and a reference-image link.
      if (choice.category === 'characters') {
        const action = ACTIONS[Math.floor(Math.random() * ACTIONS.length)];
        return {
          emoji: choice.emoji,
          text: `${choice.name} ${action}`,
          ref: choice.ref,
          category: choice.category,
          categoryLabel: this.categoryLabel(choice.category),
        };
      }

      return {
        emoji: choice.emoji,
        text: choice.text,
        ref: null,
        category: choice.category,
        categoryLabel: this.categoryLabel(choice.category),
      };
    },
    randomize() {
      const idea = this.pickRandom();
      this.currentIdea = idea;

      // Add to the front of recent history, keep the latest 5.
      this.history.unshift({ emoji: idea.emoji, text: idea.text });
      if (this.history.length > 5) this.history.pop();

      // Replay the pop animation.
      this.isAnimating = false;
      requestAnimationFrame(() => {
        this.isAnimating = true;
      });
    },
  },
}).mount('#app');
