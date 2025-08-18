# Mini Events - /events Page

A simple events management page built with Next.js, featuring a form to add events and a list to manage them with localStorage persistence.

## How to run:

1. **Install dependencies:**
   ```sh
   pnpm install
   ```

3. **Start development server:**
   ```sh
   cd apps/web && pnpm dev
   ```

4. **Open your browser and navigate to:**
   ```
   http://localhost:3001/events
   ```

## Path of the page:
```
/events
```

## Features:
- ✅ Add events with name and date
- ✅ View all events in a clean list
- ✅ Delete events with one click
- ✅ Search events by name
- ✅ Data persists in localStorage
- ✅ Mobile-friendly responsive design
- ✅ No backend required - client-side only

## Notes/Assumptions:
- **No environment setup needed** - Works out of the box
- **Client-side only** - No API or database required
- **localStorage persistence** - Events saved automatically
- **TypeScript support** - Full type safety
- **TailwindCSS styling** - Modern, responsive design
- **All build issues resolved** - Ready to run immediately

## Screenshot:

![img](./events.png)
---

**Built with:** Next.js 15, TypeScript, TailwindCSS, Turborepo
