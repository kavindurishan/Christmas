import { initializeApp } from 'firebase/app';
import {
  addDoc,
  collection,
  doc,
  increment,
  onSnapshot,
  query,
  updateDoc,
  where,
} from 'firebase/firestore';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyDYUR9BXLmMU8EcvUQCEE5JfjlPG-PBW6U',
  authDomain: 'shuttle-christmas.firebaseapp.com',
  projectId: 'shuttle-christmas',
  storageBucket: 'shuttle-christmas.firebasestorage.app',
  messagingSenderId: '741185187726',
  appId: '1:741185187726:web:f96fb63b791fbd9798bedf',
  measurementId: 'G-VM4YLYWVRS',
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

const WISHES_COLLECTION = 'wishes';
const VALID_SHUTTLES = ['panadura', 'negombo'];
const VALID_ORNAMENTS = ['star', 'bell', 'gift', 'bauble', 'snowflake', 'santa'];
const VALID_COLORS = ['crimson', 'gold', 'emerald', 'midnight'];

function sortNewestFirst(list) {
  return [...list].sort(
    (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
  );
}

export function subscribeAllShuttlesSummary(onUpdate, onError) {
  const colRef = collection(db, WISHES_COLLECTION);
  return onSnapshot(
    colRef,
    (snapshot) => {
      const grouped = { panadura: [], negombo: [] };
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        const sid = data.shuttleId;
        if (grouped[sid]) {
          grouped[sid].push({ id: docSnap.id, ...data });
        }
      });

      const panSorted = sortNewestFirst(grouped.panadura);
      const negSorted = sortNewestFirst(grouped.negombo);

      onUpdate({
        counts: {
          panadura: panSorted.length,
          negombo: negSorted.length,
        },
        previews: {
          panadura: panSorted[0] || null,
          negombo: negSorted[0] || null,
        },
      });
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

export function subscribeShuttleWishes(shuttleId, onUpdate, onError) {
  if (!VALID_SHUTTLES.includes(shuttleId)) {
    onUpdate([]);
    return () => {};
  }
  const q = query(
    collection(db, WISHES_COLLECTION),
    where('shuttleId', '==', shuttleId)
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const items = [];
      snapshot.forEach((docSnap) => {
        items.push({ id: docSnap.id, ...docSnap.data() });
      });
      onUpdate(sortNewestFirst(items));
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

export async function addShuttleWish(shuttleId, payload) {
  if (!VALID_SHUTTLES.includes(shuttleId)) {
    throw new Error('Shuttle not found.');
  }

  const {
    author = '',
    isAnonymous = false,
    batch = '',
    recipient = 'Driver Uncle',
    message = '',
    ornament = 'bauble',
    color = 'crimson',
  } = payload || {};

  const trimmedMessage = String(message).trim();
  if (!trimmedMessage || trimmedMessage.length < 3) {
    throw new Error('Please write a wish (at least 3 characters).');
  }
  if (trimmedMessage.length > 400) {
    throw new Error('Wish is too long (max 400 characters).');
  }

  const cleanAuthor = isAnonymous
    ? 'Anonymous'
    : String(author).trim().slice(0, 40) || 'SLIIT Student';

  const wishDoc = {
    shuttleId,
    author: cleanAuthor,
    isAnonymous: Boolean(isAnonymous),
    batch: String(batch).trim().slice(0, 24),
    recipient: String(recipient).trim().slice(0, 40) || 'Driver Uncle',
    message: trimmedMessage,
    ornament: VALID_ORNAMENTS.includes(ornament) ? ornament : 'bauble',
    color: VALID_COLORS.includes(color) ? color : 'crimson',
    reactions: { heart: 0, tree: 0 },
    createdAt: new Date().toISOString(),
  };

  const docRef = await addDoc(collection(db, WISHES_COLLECTION), wishDoc);
  return { id: docRef.id, ...wishDoc };
}

export async function reactToShuttleWish(wishId, type) {
  if (!['heart', 'tree'].includes(type)) return;
  const wishRef = doc(db, WISHES_COLLECTION, wishId);
  await updateDoc(wishRef, {
    [`reactions.${type}`]: increment(1),
  });
}
