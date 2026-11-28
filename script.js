const books = [
  ["Genesis", 50, "The beginning of creation, humanity, and God’s covenant story with Abraham and his family."],
  ["Exodus", 40, "The story of Israel’s liberation from Egypt and God forming a people through covenant."],
  ["Leviticus", 27, "Laws and worship practices that teach Israel about holiness and life with God."],
  ["Numbers", 36, "Israel’s wilderness journey toward the promised land, marked by testing and God’s faithfulness."],
  ["Deuteronomy", 34, "Moses’ farewell speeches and a renewed call to love and follow God."],
  ["Joshua", 24, "Israel enters the promised land and learns to live as God’s covenant people."],
  ["Judges", 21, "A cycle of struggle and rescue in Israel, with God raising up leaders to deliver the people."],
  ["Ruth", 4, "A tender story of loyalty, kindness, and hope in the family line of King David."],
  ["1 Samuel", 31, "The transition from Israel’s judges to its first kings, including the rise of David."],
  ["2 Samuel", 24, "David’s reign as king and the lasting promise God makes to his family."],
  ["1 Kings", 22, "Solomon’s reign, the temple, and the division of the kingdom."],
  ["2 Kings", 25, "The stories of Israel and Judah’s kings leading to exile."],
  ["1 Chronicles", 29, "Israel’s story retold with a focus on David, worship, and the temple."],
  ["2 Chronicles", 36, "Judah’s kings and the temple, ending with hope for a return from exile."],
  ["Ezra", 10, "The people return from exile and rebuild the temple in Jerusalem."],
  ["Nehemiah", 13, "Jerusalem’s walls are rebuilt and the community renews its commitment to God."],
  ["Esther", 10, "A courageous queen helps save her people while God’s providence works behind the scenes."],
  ["Job", 42, "A profound exploration of suffering, faith, and the limits of human understanding."],
  ["Psalms", 150, "Songs and prayers of praise, grief, trust, and worship for every season of life."],
  ["Proverbs", 31, "Practical wisdom for living well, grounded in reverence for God."],
  ["Ecclesiastes", 12, "A searching reflection on life’s meaning and the gifts found in each day."],
  ["Song of Solomon", 8, "Poetry celebrating love, desire, and the beauty of commitment."],
  ["Isaiah", 66, "Prophetic words of warning and comfort, with a vision of restoration and a coming servant."],
  ["Jeremiah", 52, "A prophet’s call to a wayward nation and a promise of a new covenant."],
  ["Lamentations", 5, "Poems of grief after Jerusalem’s fall, holding sorrow alongside hope."],
  ["Ezekiel", 48, "Visions of judgment, renewal, and God’s presence returning to the people."],
  ["Daniel", 12, "Stories of courage in exile and visions of God’s enduring kingdom."],
  ["Hosea", 14, "A prophet’s life and message portray God’s steadfast love for an unfaithful people."],
  ["Joel", 3, "A call to return to God and a promise of the Spirit poured out on all people."],
  ["Amos", 9, "A call for justice, integrity, and worship that changes how people live."],
  ["Obadiah", 1, "A short prophecy about Edom and the hope of God’s justice."],
  ["Jonah", 4, "A reluctant prophet discovers the breadth of God’s compassion."],
  ["Micah", 7, "A message of justice and mercy, with hope for a shepherd-king."],
  ["Nahum", 3, "A poetic announcement of Nineveh’s fall and relief for the oppressed."],
  ["Habakkuk", 3, "A prophet’s honest questions about injustice lead to a bold declaration of trust."],
  ["Zephaniah", 3, "A warning of judgment and a promise that God will renew and rejoice over the people."],
  ["Haggai", 2, "Encouragement to rebuild the temple and put God’s presence first."],
  ["Zechariah", 14, "Visions of restoration and hope for a humble king and a renewed Jerusalem."],
  ["Malachi", 4, "A call to faithful worship and a promise that a messenger will prepare the way."],
  ["Matthew", 28, "Jesus the Messiah fulfills Israel’s story through his teaching, death, and resurrection."],
  ["Mark", 16, "A fast-moving account of Jesus’ ministry, sacrifice, and the surprising good news of the empty tomb."],
  ["Luke", 24, "An orderly account of Jesus’ life, highlighting God’s welcome for all people."],
  ["John", 21, "Signs and conversations reveal Jesus as the Son of God and the source of life."],
  ["Acts", 28, "The Holy Spirit empowers Jesus’ followers to carry the good news from Jerusalem to the world."],
  ["Romans", 16, "Paul explains the good news of grace and the new life it creates for all who believe."],
  ["1 Corinthians", 16, "Guidance for a divided church on love, worship, spiritual gifts, and resurrection."],
  ["2 Corinthians", 13, "Paul reflects on weakness, reconciliation, generosity, and the strength of God’s grace."],
  ["Galatians", 6, "A passionate defense of freedom and belonging through faith in Jesus."],
  ["Ephesians", 6, "A vision of unity in Christ and a practical call to live as one new community."],
  ["Philippians", 4, "A joyful letter about humility, perseverance, and finding contentment in Christ."],
  ["Colossians", 4, "A celebration of Jesus’ supremacy and a new way of life shaped by him."],
  ["1 Thessalonians", 5, "Encouragement to stay faithful, love one another, and hold on to hope."],
  ["2 Thessalonians", 3, "Steady encouragement about perseverance and living responsibly while awaiting Christ."],
  ["1 Timothy", 6, "Practical guidance for church leadership, teaching, and care for one another."],
  ["2 Timothy", 4, "A personal farewell urging courage, endurance, and faithfulness to the gospel."],
  ["Titus", 3, "Advice on healthy church life and the good works that grow from grace."],
  ["Philemon", 1, "A personal appeal for forgiveness and a new relationship between brothers in Christ."],
  ["Hebrews", 13, "An encouragement to persevere, showing how Jesus brings God’s promises to fulfillment."],
  ["James", 5, "Practical wisdom calling believers to put faith into action."],
  ["1 Peter", 5, "Hope and encouragement for communities facing hardship and uncertainty."],
  ["2 Peter", 3, "A reminder to grow in faith and hold fast to the truth."],
  ["1 John", 5, "A warm assurance that knowing God is shown through faith, truth, and love."],
  ["2 John", 1, "A brief call to walk in truth and love while staying discerning."],
  ["3 John", 1, "Encouragement to welcome fellow workers who serve the truth."],
  ["Jude", 1, "A short appeal to stay faithful and care for one another."],
  ["Revelation", 22, "A vivid vision of God’s victory, the renewal of creation, and hope for the church."]
];

const oldTestamentCount = 39;
const booksGrid = document.querySelector("#books-grid");
const searchInput = document.querySelector("#book-search");
const countLabel = document.querySelector("#results-count");
const noResults = document.querySelector("#no-results");
const filters = [...document.querySelectorAll(".filter-button")];
const dialog = document.querySelector("#book-dialog");
let activeFilter = "all";

function renderBooks() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const filtered = books
    .map((book, index) => ({ book, index, testament: index < oldTestamentCount ? "old" : "new" }))
    .filter(({ book, testament }) => (activeFilter === "all" || testament === activeFilter) && book[0].toLocaleLowerCase().includes(query));

  booksGrid.replaceChildren(...filtered.map(({ book, index, testament }) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "book-card";
    button.dataset.bookIndex = index;
    button.setAttribute("aria-label", `${book[0]}, ${testament === "old" ? "Old" : "New"} Testament, ${book[1]} ${book[1] === 1 ? "chapter" : "chapters"}`);

    const number = document.createElement("span");
    number.className = "book-number";
    number.textContent = String(index + 1).padStart(2, "0");
    const name = document.createElement("span");
    name.className = "book-name";
    name.textContent = book[0];
    button.append(number, name);
    return button;
  }));
  const total = filtered.length;
  countLabel.textContent = query
    ? `Showing ${total} ${total === 1 ? "book" : "books"} matching “${searchInput.value.trim()}”`
    : activeFilter === "all"
      ? "Showing all 66 books"
      : `Showing ${total} ${activeFilter === "old" ? "Old Testament" : "New Testament"} books`;
  noResults.hidden = total !== 0;
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filters.forEach((filter) => {
      const selected = filter === button;
      filter.classList.toggle("is-active", selected);
      filter.setAttribute("aria-pressed", String(selected));
    });
    renderBooks();
  });
});

searchInput.addEventListener("input", renderBooks);
booksGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-book-index]");
  if (!button) return;
  const index = Number(button.dataset.bookIndex);
  const [name, chapters, description] = books[index];
  document.querySelector("#dialog-title").textContent = name;
  document.querySelector("#dialog-testament").textContent = index < oldTestamentCount ? "Old Testament" : "New Testament";
  document.querySelector("#dialog-meta").textContent = `${chapters} ${chapters === 1 ? "chapter" : "chapters"} · Book ${index + 1} of 66`;
  document.querySelector("#dialog-description").textContent = description;
  dialog.showModal();
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const songSearch = document.querySelector("#song-search");
const songCards = [...document.querySelectorAll(".song-card")];
const songCount = document.querySelector("#song-count");
const noSongs = document.querySelector("#song-no-results");

songSearch.addEventListener("input", () => {
  const query = songSearch.value.trim().toLocaleLowerCase();
  const visibleCount = songCards.reduce((count, song) => {
    const matches = song.dataset.songTitle.toLocaleLowerCase().includes(query);
    song.hidden = !matches;
    return count + Number(matches);
  }, 0);

  songCount.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "song" : "songs"}`;
  noSongs.hidden = visibleCount !== 0;
});

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.querySelector(".sr-only").textContent = isExpanded ? "Open navigation menu" : "Close navigation menu";
  navigation.classList.toggle("is-open", !isExpanded);
});
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.querySelector(".sr-only").textContent = "Open navigation menu";
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !event.ctrlKey && !event.metaKey && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();
renderBooks();
