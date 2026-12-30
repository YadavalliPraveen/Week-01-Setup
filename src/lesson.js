import img0 from './images/backpack.png'
import img1 from './images/speech-balloon.png'
import img2 from './images/open-book.png'
export const art = { backpack: img0, 'speech-balloon': img1, 'open-book': img2 }
export const week = 1
export const title = 'First React app'
export const tracks = ['ShopEase', 'ChatterBox', 'BlogCraft']
export const studentCheck = [
  'Type a first name and see the greeting change.',
  'Type a first name and see the greeting change.',
  'Type a first name and see the greeting change.',
]
export const tasks = [
  '1) Install Node.js, VS Code, Git. 2) Create a Vite + React app (e.g. shopease) and open it on localhost:5173. 3) Create GitHub repo, make first commit, write a 5-line project brief (what you sell, who buys) with AI help.',
  '1) Install Node.js, VS Code, Git. 2) Create a Vite + React app (e.g. chatterbox) and open it on localhost:5173. 3) Create GitHub repo, make first commit, write a 5-line project brief (who chats, what rooms/contacts) with AI help.',
  '1) Install Node.js, VS Code, Git. 2) Create a Vite + React app (e.g. blogcraft) and open it on localhost:5173. 3) Create GitHub repo, make first commit, write a 5-line project brief (blog topic, who writes, who reads) with AI help.',
]
export const briefs = [
  [
    'Find daily supplies without walking between campus shops.',
    'Students can compare prices before placing a practice order.',
    'Search the catalogue and filter by category.',
    'Save favourites and update the cart.',
    'Try checkout and revisit an order.',
  ],
  [
    'Keep study group conversations in one place.',
    'Students can practise messaging classmates using fictional conversations.',
    'Choose a contact and review messages.',
    'Send a message and get a simulated reply.',
    'Search old conversations and track unread replies.',
  ],
  [
    'Give student writers a place to share lab notes.',
    'Readers browse published articles while writers work on drafts.',
    'Find posts by title or topic.',
    'Write Markdown and see a live preview.',
    'Publish, edit or remove an article.',
  ],
]
export const plans = [
  [
    [
      'Home',
      'Landing page',
      ['Shop name', 'Hero image', 'Shop now'],
      'Browse products',
      1,
    ],
    [
      'Products',
      'Listing',
      ['Search', 'Category', 'Product cards'],
      'Select notebook',
      2,
    ],
    [
      'Product details',
      'Detail',
      ['Photo', 'Price', 'Description'],
      'Add to cart',
      3,
    ],
    ['Cart', 'Summary', ['Quantity', 'Total'], 'Checkout', 4],
    ['Checkout', 'Form', ['Address', 'Mock payment', 'Review'], 'Finish', 0],
    ['Login', 'Form', ['Email', 'Password'], 'Continue', 0],
  ],
  [
    ['Login', 'Form', ['Email', 'Password'], 'Continue', 1],
    [
      'Chat list',
      'List',
      ['Avatar', 'Contact name', 'Message preview'],
      'Open chat',
      2,
    ],
    [
      'Chat window',
      'Conversation',
      ['Messages', 'Text input', 'Send'],
      'Back to list',
      1,
    ],
    ['Settings', 'Profile', ['Display name', 'Status', 'Avatar'], 'Save', 1],
  ],
  [
    ['Home', 'Listing', ['Search', 'Tags', 'Post cards'], 'Read article', 1],
    [
      'Post detail',
      'Reader',
      ['Title', 'Author', 'Article'],
      'Back to posts',
      0,
    ],
    [
      'Editor',
      'Form',
      ['Title', 'Toolbar', 'Draft text', 'Preview'],
      'Save draft',
      3,
    ],
    ['My posts', 'Dashboard', ['Drafts', 'Published', 'Edit'], 'Edit draft', 2],
    ['Login', 'Form', ['Email', 'Password'], 'Sign in', 3],
  ],
]
