# 🚀 Next.js + TypeScript Learning Journey

> Yeh repository meri **Next.js** aur **TypeScript** seekhne ki journey hai.  
> Main yahan apne notes, projects, aur practice code save karta hoon.

---

## 👨‍💻 About This Repo

Is repository mein main step-by-step Next.js aur TypeScript concepts seekh raha hoon.  
Har folder ek alag topic ya project represent karta hai.

---

## 🗂️ Folder Structure

```
📦 nextjs-learning/
├── 📁 01-basics/                  # Next.js ke basic concepts
│   ├── pages/                     # Pages Router (app vs pages)
│   ├── components/                # Reusable components
│   └── notes.md                   # Notes aur important points
│
├── 📁 02-typescript-basics/       # TypeScript fundamentals
│   ├── types/                     # Type definitions
│   ├── interfaces/                # Interface examples
│   └── notes.md
│
├── 📁 03-routing/                 # Next.js Routing (App Router)
│   ├── dynamic-routes/            # [id] dynamic routes
│   ├── nested-routes/             # Nested layouts
│   └── notes.md
│
├── 📁 04-data-fetching/           # Data fetching methods
│   ├── server-components/         # React Server Components
│   ├── client-components/         # 'use client' components
│   └── notes.md
│
├── 📁 05-api-routes/              # API Routes / Route Handlers
│   ├── rest-api/                  # REST API examples
│   └── notes.md
│
├── 📁 06-styling/                 # Styling in Next.js
│   ├── tailwind/                  # Tailwind CSS
│   ├── css-modules/               # CSS Modules
│   └── notes.md
│
├── 📁 07-state-management/        # State management
│   ├── useState-useEffect/        # Basic React hooks
│   ├── context-api/               # Context API
│   └── notes.md
│
├── 📁 08-projects/                # Mini projects
│   ├── todo-app/                  # Todo App project
│   ├── blog/                      # Blog project
│   └── portfolio/                 # Portfolio project
│
└── 📄 README.md                   # Yeh file
```

---

## 📚 Topics Covered

### ✅ Next.js Topics

| Topic | Status |
|-------|--------|
| Next.js Setup & Installation | ✅ Done |
| File-based Routing | 🔄 In Progress |
| App Router vs Pages Router | 🔄 In Progress |
| Server Components | ⏳ Pending |
| Client Components | ⏳ Pending |
| Data Fetching (fetch, async/await) | ⏳ Pending |
| API Routes / Route Handlers | ⏳ Pending |
| Image Optimization | ⏳ Pending |
| Metadata & SEO | ⏳ Pending |
| Deployment (Vercel) | ⏳ Pending |

### ✅ TypeScript Topics

| Topic | Status |
|-------|--------|
| Types & Interfaces | 🔄 In Progress |
| Type Inference | ⏳ Pending |
| Generics | ⏳ Pending |
| Enums | ⏳ Pending |
| Type Assertions | ⏳ Pending |
| Union & Intersection Types | ⏳ Pending |
| TypeScript with React Props | ⏳ Pending |
| TypeScript with API calls | ⏳ Pending |

> **Legend:** ✅ Done &nbsp;|&nbsp; 🔄 In Progress &nbsp;|&nbsp; ⏳ Pending

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 14+](https://nextjs.org/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Package Manager:** npm / yarn
- **Deployment:** [Vercel](https://vercel.com/)

---

## ⚡ Getting Started

Kisi bhi project folder ko locally run karne ke liye:

```bash
# 1. Repository clone karo
git clone https://github.com/YOUR_USERNAME/nextjs-learning.git

# 2. Folder mein jao
cd nextjs-learning/08-projects/todo-app

# 3. Dependencies install karo
npm install

# 4. Development server start karo
npm run dev
```

Browser mein open karo: [http://localhost:3000](http://localhost:3000)

---

## 📝 Key Learnings

### Next.js

```tsx
// ✅ Server Component (default in App Router)
// Yeh server par run hota hai, koi JS browser ko nahi jaata
async function ProductPage() {
  const data = await fetch('https://api.example.com/products')
  const products = await data.json()
  
  return <div>{products.map(p => <p key={p.id}>{p.name}</p>)}</div>
}

// ✅ Client Component
// Jab interactivity chahiye (useState, onClick, etc.)
'use client'
import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>Count: {count}</button>
}
```

### TypeScript

```typescript
// ✅ Interface - object ka shape define karna
interface User {
  id: number
  name: string
  email: string
  age?: number  // optional field
}

// ✅ Type - flexible type definition
type Status = 'loading' | 'success' | 'error'

// ✅ Generic - reusable type
function getFirst<T>(arr: T[]): T {
  return arr[0]
}

// ✅ React Props with TypeScript
interface ButtonProps {
  text: string
  onClick: () => void
  variant?: 'primary' | 'secondary'
}

const Button = ({ text, onClick, variant = 'primary' }: ButtonProps) => {
  return <button onClick={onClick} className={variant}>{text}</button>
}
```

---

## 📖 Resources

Yeh resources main use kar raha hoon seekhne ke liye:

- 🌐 [Next.js Official Docs](https://nextjs.org/docs)
- 🌐 [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/)
- 📺 [Next.js Tutorial - Official](https://nextjs.org/learn)
- 📺 [TypeScript Full Course](https://www.youtube.com/results?search_query=typescript+full+course)

---

## 🎯 Goals

- [ ] Next.js ka poora App Router samajhna
- [ ] TypeScript mein comfortable hona
- [ ] Full-stack app banana Next.js + TypeScript se
- [ ] Portfolio website banana
- [ ] Vercel par deploy karna

---

## 📌 Notes & Tips

> 💡 **Tip:** `'use client'` sirf tab use karo jab zarurat ho (useState, useEffect, event handlers). Warna Server Component hi better hai performance ke liye.

> 💡 **Tip:** TypeScript mein `any` type use karne se bachao. Proper types likhne se bugs automatically catch hote hain.

> 💡 **Tip:** `interface` vs `type` — dono similar hain, lekin `interface` extend ho sakta hai, `type` mein union types achhe lagte hain.

---

## 🔗 Connect

- **GitHub:** [github.com/YOUR_USERNAME](https://github.com/YOUR_USERNAME)

---

<div align="center">
  <strong>⭐ Agar yeh helpful laga toh star karo! ⭐</strong><br/>
  <em>Happy Coding! 🚀</em>
</div>