import { useState } from "react";

const initialBooks = [
  {
    title: "Fahrenheit 451",
    issue: "Contains profanity",
    rule: "profanity",
    tags: ["profanity", "political"],
    consequence: "You remove a warning about censorship itself.",
  },
  {
    title: "The Hate U Give",
    issue: "Discusses police violence",
    rule: "violence",
    tags: ["violence", "political"],
    consequence: "Students lose access to perspectives on racial injustice.",
  },
  {
    title: "1984",
    issue: "Political themes",
    rule: "political",
    tags: ["political"],
    consequence: "You eliminate critical thinking about government power.",
  },
  {
    title: "To Kill a Mockingbird",
    issue: "Racial language",
    rule: "language",
    tags: ["language", "social"],
    consequence: "Discussions about racism and justice disappear.",
  },
  {
    title: "The Catcher in the Rye",
    issue: "Profanity and rebellion",
    rule: "profanity",
    tags: ["profanity", "youth"],
    consequence: "Authentic teenage perspectives are silenced.",
  },
  {
    title: "The Great Gatsby",
    issue: "Sexual references",
    rule: "sexual content",
    tags: ["sexual content", "classic"],
    consequence: "Themes of wealth and disillusionment are lost.",
  },
  {
    title: "Of Mice and Men",
    issue: "Offensive language",
    rule: "language",
    tags: ["language", "social"],
    consequence: "Important discussions about disability and poverty vanish.",
  },
  {
    title: "Brave New World",
    issue: "Sexual themes",
    rule: "sexual content",
    tags: ["sexual content", "political"],
    consequence: "Warnings about technological control are ignored.",
  },
  {
    title: "The Color Purple",
    issue: "Sexual violence",
    rule: "violence",
    tags: ["violence", "sexual content"],
    consequence: "Voices of marginalized women are erased.",
  },
  {
    title: "Beloved",
    issue: "Graphic violence",
    rule: "violence",
    tags: ["violence", "historical"],
    consequence: "Understanding of slavery’s trauma is diminished.",
  },
  {
    title: "Slaughterhouse-Five",
    issue: "Anti-war themes",
    rule: "political",
    tags: ["political", "violence"],
    consequence: "Critical perspectives on war are lost.",
  },
  {
    title: "Lord of the Flies",
    issue: "Violence",
    rule: "violence",
    tags: ["violence", "psychological"],
    consequence: "Insights into human nature are removed.",
  },
  {
    title: "Animal Farm",
    issue: "Political satire",
    rule: "political",
    tags: ["political"],
    consequence: "Understanding of propaganda weakens.",
  },
  {
    title: "The Handmaid’s Tale",
    issue: "Sexual oppression",
    rule: "sexual content",
    tags: ["sexual content", "political"],
    consequence: "Warnings about authoritarianism are muted.",
  },
  {
    title: "The Bluest Eye",
    issue: "Sexual abuse",
    rule: "sexual content",
    tags: ["sexual content", "social"],
    consequence: "Conversations about trauma and identity disappear.",
  },
  {
    title: "Looking for Alaska",
    issue: "Sexual content",
    rule: "sexual content",
    tags: ["sexual content", "youth"],
    consequence: "Realistic teen experiences are restricted.",
  },
  {
    title: "Thirteen Reasons Why",
    issue: "Suicide themes",
    rule: "sensitive",
    tags: ["mental health", "youth"],
    consequence: "Mental health awareness declines.",
  },
  {
    title: "The Kite Runner",
    issue: "Sexual violence",
    rule: "violence",
    tags: ["violence", "historical"],
    consequence: "Global perspectives on conflict are reduced.",
  },
  {
    title: "Persepolis",
    issue: "Political content",
    rule: "political",
    tags: ["political", "memoir"],
    consequence: "Firsthand accounts of revolution are lost.",
  },
  {
    title: "Maus",
    issue: "Holocaust depiction",
    rule: "violence",
    tags: ["violence", "historical"],
    consequence: "Understanding of genocide is weakened.",
  },
  {
    title: "Fun Home",
    issue: "LGBTQ+ themes",
    rule: "identity",
    tags: ["identity", "memoir"],
    consequence: "Representation of diverse identities disappears.",
  },
  {
    title: "Gender Queer",
    issue: "Explicit illustrations",
    rule: "sexual content",
    tags: ["sexual content", "identity"],
    consequence: "Discussions on gender identity are limited.",
  },
  {
    title: "This Book Is Gay",
    issue: "Sex education",
    rule: "sexual content",
    tags: ["sexual content", "education"],
    consequence: "Access to inclusive health information is reduced.",
  },
  {
    title: "Crank",
    issue: "Drug use",
    rule: "substance",
    tags: ["substance", "youth"],
    consequence: "Understanding addiction struggles is diminished.",
  },
  {
    title: "Go Ask Alice",
    issue: "Drug abuse",
    rule: "substance",
    tags: ["substance"],
    consequence: "Lessons about consequences of addiction are lost.",
  },
  {
    title: "A Clockwork Orange",
    issue: "Extreme violence",
    rule: "violence",
    tags: ["violence"],
    consequence: "Debates on free will and morality vanish.",
  },
  {
    title: "Lolita",
    issue: "Sexual content",
    rule: "sexual content",
    tags: ["sexual content"],
    consequence: "Complex literary discussions are avoided.",
  },
  {
    title: "The Absolutely True Diary of a Part-Time Indian",
    issue: "Language and sexuality",
    rule: "language",
    tags: ["language", "identity"],
    consequence: "Indigenous voices are suppressed.",
  },
  {
    title: "Speak",
    issue: "Sexual assault",
    rule: "violence",
    tags: ["violence", "youth"],
    consequence: "Awareness of survivor experiences declines.",
  },
  {
    title: "Sold",
    issue: "Human trafficking",
    rule: "violence",
    tags: ["violence", "global"],
    consequence: "Global injustices become invisible.",
  },
  {
    title: "The Outsiders",
    issue: "Violence",
    rule: "violence",
    tags: ["violence", "youth"],
    consequence: "Class conflict discussions are reduced.",
  },
  {
    title: "Harry Potter Series",
    issue: "Magic and witchcraft",
    rule: "religious",
    tags: ["fantasy", "religious"],
    consequence: "Imagination and creativity are restricted.",
  },
  {
    title: "The Giver",
    issue: "Dark themes",
    rule: "sensitive",
    tags: ["sensitive", "political"],
    consequence: "Exploration of dystopian ethics is lost.",
  },
  {
    title: "Bridge to Terabithia",
    issue: "Death themes",
    rule: "sensitive",
    tags: ["sensitive", "youth"],
    consequence: "Understanding grief becomes harder.",
  },
  {
    title: "Roll of Thunder, Hear My Cry",
    issue: "Racism",
    rule: "social",
    tags: ["social", "historical"],
    consequence: "Lessons on inequality fade.",
  },
  {
    title: "James and the Giant Peach",
    issue: "Inappropriate language",
    rule: "language",
    tags: ["language", "children"],
    consequence: "Whimsical storytelling is limited.",
  },
  {
    title: "Charlotte’s Web",
    issue: "Talking animals",
    rule: "religious",
    tags: ["children"],
    consequence: "Childhood moral lessons are lost.",
  },
  {
    title: "The Golden Compass",
    issue: "Anti-religious themes",
    rule: "religious",
    tags: ["religious", "fantasy"],
    consequence: "Philosophical questioning is discouraged.",
  },
  {
    title: "Where the Wild Things Are",
    issue: "Behavior concerns",
    rule: "behavior",
    tags: ["children"],
    consequence: "Creative emotional exploration is limited.",
  },
  {
    title: "And Tango Makes Three",
    issue: "Same-sex parenting",
    rule: "identity",
    tags: ["identity", "children"],
    consequence: "Representation of diverse families disappears.",
  },
  {
    title: "The Hunger Games",
    issue: "Violence",
    rule: "violence",
    tags: ["violence", "political"],
    consequence: "Critiques of power systems are reduced.",
  },
  {
    title: "Divergent",
    issue: "Violence",
    rule: "violence",
    tags: ["violence"],
    consequence: "Discussions about identity and control are lost.",
  },
  {
    title: "Twilight",
    issue: "Sexual themes",
    rule: "sexual content",
    tags: ["sexual content"],
    consequence: "Popular cultural discussions are limited.",
  },
  {
    title: "The Perks of Being a Wallflower",
    issue: "Drug use and sexuality",
    rule: "substance",
    tags: ["substance", "sexual content"],
    consequence: "Teen mental health narratives are reduced.",
  },
  {
    title: "Eleanor & Park",
    issue: "Language",
    rule: "language",
    tags: ["language", "youth"],
    consequence: "Realistic relationship stories are muted.",
  },
  {
    title: "The Glass Castle",
    issue: "Abuse",
    rule: "violence",
    tags: ["violence", "memoir"],
    consequence: "Understanding resilience is diminished.",
  },
  {
    title: "Into the Wild",
    issue: "Risky behavior",
    rule: "behavior",
    tags: ["behavior"],
    consequence: "Exploration of independence is discouraged.",
  },
  {
    title: "Catch-22",
    issue: "War satire",
    rule: "political",
    tags: ["political"],
    consequence: "Absurdities of war go unexamined.",
  },
  // {
  //   title: "Invisible Man",
  //   issue: "Racial themes",
  //   rule: "social",
  //   tags: ["social"],
  //   consequence: "Critical race discussions weaken.",
  // },
];
export default function App() {
  const getRuleMessage = (rule) => {
    switch (rule) {
      case "profanity":
        return "Due to this decision, all books containing profanity have been banned.";
      case "violence":
        return "All books containing violence have now been banned.";
      case "political":
        return "All books with political themes have now been banned.";
      case "language":
        return "All books with controversial language have now been banned.";
      case "mature":
        return "All books with mature themes have now been banned.";
      case "magic":
        return "All books involving magic or fantasy have now been banned.";
      default:
        return "A new restriction has been applied to the library.";
    }
  };
  const getComplaintMessage = (book, complaints, totalBooks) => {
    const mainTag = book.tags[0]; // use first tag for message
    return `⚠️ Parents are unhappy you kept a book that contains ${mainTag} themes. Some parents have left.`;
  };
  const [screen, setScreen] = useState("landing");
  const [notification, setNotification] = useState("");
  const [difficulty, setDifficulty] = useState(null); // "easy" | "hard"
  const [message, setMessage] = useState("");
  const [books, setBooks] = useState(initialBooks);
  const [pscreen, setPscreen] = useState("");
  const [index, setIndex] = useState(0);
  const [rules, setRules] = useState([]);
  const [banned, setBanned] = useState([]);
  const [complaints, setComplaints] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [kept, setKept] = useState([]);
  const [totalBooks, setTotalBooks] = useState(0);
  const checkGameEnd = (newBanned, newKept, nextIndex) => {
    const half = Math.floor(totalBooks / 2);

    if (nextIndex >= totalBooks) return true;
    if (newBanned.length > half) {
      setPscreen("banned");
      return true;
    }
    if (newKept.length > half) return true;

    return false;
  };

  const startGame = (level) => {
    let selectedBooks;

    if (level === "easy") {
      // Shuffle and take first 6
      selectedBooks = [...initialBooks]
        .sort(() => 0.5 - Math.random())
        .slice(0, 5);
    } else {
      selectedBooks = [...initialBooks];
    }
    setTotalBooks(selectedBooks.length);
    setBooks(selectedBooks);
    setIndex(0);
    setRules([]);
    setBanned([]);
    setComplaints(0);

    setScreen("game");
  };

  const currentBook = books[index];
  const showNotification = (message) => {
    setNotification(message);

    setTimeout(() => {
      setNotification("");
    }, 2500); // disappears after 2.5 sec
  };

  const applyRules = (newRules, currentBooks) => {
    return currentBooks.filter(
      (book) => !newRules.some((rule) => book.tags.includes(rule)),
    );
  };

  const handleBan = () => {
    const ruleAlreadyExists = rules.includes(currentBook.rule);

    const newRules = ruleAlreadyExists ? rules : [...rules, currentBook.rule];

    const updatedBooks = applyRules(newRules, books);

    if (!ruleAlreadyExists) {
      showNotification(getRuleMessage(currentBook.rule));
    } else {
      showNotification("⚠️ This rule is already in effect.");
    }

    const newBanned = [...banned, currentBook.title];

    const nextIndex = index + 1;

    if (checkGameEnd(newBanned, kept, nextIndex)) {
      setBanned(newBanned);
      setRules(newRules);
      setScreen("result");
      return;
    }

    setRules(newRules);
    setBanned(newBanned);
    setBooks(updatedBooks);
    setIndex(nextIndex % updatedBooks.length);
  };

  const handleKeep = () => {
    const newKept = [...kept, currentBook.title];
    const nextComplaints = complaints + 1;

    const message = getComplaintMessage(
      currentBook,
      nextComplaints,
      totalBooks,
    );

    showNotification(message);

    const halfway = Math.floor(totalBooks / 2);

    // 🚨 escalation condition
    if (nextComplaints > halfway) {
      setKept(newKept);
      setComplaints(nextComplaints);

      // small delay so user sees message before screen change
      setTimeout(() => {
        setScreen("result");
      }, 1500);

      return;
    }

    // normal flow
    if (checkGameEnd(banned, newKept)) {
      setKept(newKept);
      setComplaints(nextComplaints);
      setScreen("result");
      return;
    }

    setKept(newKept);
    setComplaints(nextComplaints);
    setIndex((prev) => (prev + 1) % books.length);
  };

  if (gameOver) {
    return (
      <div style={styles.container}>
        {pscreen === "banned" ? (
          <>
            <h1>📚 The Library is Empty</h1>
            <p>
              In trying to remove every objectionable idea, you removed every
              book.
            </p>
            <p>This is the consequence of unchecked censorship.</p>
          </>
        ) : (
          <>
            <h1>⚠️ Community Backlash</h1>
            <p>Parents are outraged. Pressure is rising.</p>
            <p>
              Protecting access to ideas isn't always comfortable— but it
              preserves freedom.
            </p>
          </>
        )}
        <button onClick={() => window.location.reload()}>Restart</button>
      </div>
    );
  }
  if (screen === "landing") {
    return (
      <div style={styles.container}>
        <h1>📚 The Empty Library</h1>

        <p style={styles.paragraph}>
          You are a school administrator deciding whether to ban or keep books
          challenged by the community.
        </p>

        <h2>Select Difficulty</h2>

        <div style={{ marginTop: "20px" }}>
          <button
            style={styles.keep}
            onClick={() => {
              setDifficulty("easy");
              startGame("easy");
            }}
          >
            Easy (5 Books)
          </button>

          <button
            style={{ ...styles.ban, marginLeft: "10px" }}
            onClick={() => {
              setDifficulty("hard");
              startGame("hard");
            }}
          >
            Difficult (All Books)
          </button>
        </div>
      </div>
    );
  }
  if (screen === "result") {
    const bannedEverything = books.length === 0;

    return (
      <div style={styles.container}>
        <h1>📊 Results</h1>

        {pscreen === "banned" ? (
          <>
            <h2>📚 The Empty Library</h2>
            <p style={styles.paragraph}>
              You now have an empty library. In the process of banning books to
              address concerns, you removed not only controversial titles but
              also important works. Even widely accepted materials, such as
              religious texts or educational resources like anatomy textbooks,
              could be challenged under broad rules due to references to
              sensitive topics.
            </p>

            <p style={styles.paragraph}>
              This outcome shows how censorship can expand beyond its original
              intent, ultimately limiting access to knowledge and weakening the
              educational experience for all students.
            </p>
          </>
        ) : (
          <>
            <h2>🏫 The Empty School</h2>
            <p style={styles.paragraph}>
              By keeping all books available without restrictions, you
              maintained access to diverse ideas and perspectives. However,
              ongoing concerns from parents were not fully addressed.
            </p>

            <p style={styles.paragraph}>
              Over time, complaints increased, and many families chose to remove
              their children from the school. This resulted in declining
              enrollment and growing tension within the community.
            </p>
          </>
        )}

        <h2>⚖️ Final Reflection</h2>
        <p style={styles.paragraph}>
          This simulation shows that it is difficult to satisfy everyone when it
          comes to controversial books. Completely banning books removes
          valuable opportunities for learning, while keeping everything without
          limitations can create conflict within the community.
        </p>

        <p style={styles.paragraph}>
          A more balanced approach may be more effective such as restricting
          access based on age, requiring parental consent, or guiding how
          certain books are used in classrooms. This allows schools to address
          concerns while still preserving students’ access to important ideas
          and perspectives.
        </p>

        <button onClick={() => window.location.reload()}>Play Again</button>
      </div>
    );
  }
  if (screen === "game") {
    return (
      <div style={styles.container}>
        <h1>📖 The Empty Library</h1>
        {notification && <div style={styles.notification}>{notification}</div>}

        <div style={styles.card}>
          <h2>{currentBook.title}</h2>
          <p>
            <strong>Challenge:</strong> {currentBook.issue}
          </p>
        </div>

        <div style={styles.buttons}>
          <button onClick={handleBan} style={styles.ban}>
            Ban Book
          </button>
          <button onClick={handleKeep} style={styles.keep}>
            Keep Book
          </button>
        </div>

        <div style={styles.stats}>
          {message && (
            <p style={{ marginTop: "20px", fontWeight: "bold" }}>{message}</p>
          )}
          <p>
            <strong>Restrictions:</strong> {rules.join(", ") || "None"}
          </p>
          <p>
            <strong>Kept:</strong> {kept.length}
          </p>
          <p>
            <strong>Banned:</strong> {banned.length}
          </p>
          <p>
            <strong>Complaints:</strong> {complaints}
          </p>
        </div>
      </div>
    );
  }
}
const styles = {
  notification: {
    position: "fixed",
    top: "20px",
    left: "50%",
    transform: "translateX(-50%)",
    backgroundColor: "#d32f2f",
    color: "white",
    padding: "15px 25px",
    borderRadius: "8px",
    fontWeight: "bold",
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
    zIndex: 1000,
    animation: "fadeInOut 2.5s ease",
  },
  paragraph: {
    maxWidth: "700px",
    margin: "20px auto",
    lineHeight: "1.6",
    fontSize: "16px",
  },
  container: {
    textAlign: "center",
    fontFamily: "Arial",
    padding: "40px",
  },
  card: {
    border: "2px solid #333",
    padding: "20px",
    margin: "20px auto",
    width: "300px",
    borderRadius: "10px",
  },
  buttons: {
    margin: "20px",
  },
  ban: {
    backgroundColor: "#ff4d4d",
    color: "white",
    padding: "10px",
    marginRight: "10px",
    border: "none",
    cursor: "pointer",
  },
  keep: {
    backgroundColor: "#4CAF50",
    color: "white",
    padding: "10px",
    border: "none",
    cursor: "pointer",
  },
  stats: {
    marginTop: "20px",
  },
};
