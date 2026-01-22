# Match App - Run & Test Guide

## Quick Start (2 minutes)

### 1. Install & Run
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open browser to:
http://localhost:3000
```

### 2. Login
Use any credentials (no real auth needed):
- Email: `demo@example.com`
- Password: `anything`

### 3. Start Testing!

---

## Complete Feature Test Guide

### Test 1: Authentication (2 minutes)

#### Splash Screen
- [ ] See Match logo with hot pink background
- [ ] "It's match!" text visible
- [ ] "New here? Sign up" button visible
- [ ] "Already have account?" button visible

#### Login Page
- [ ] Email input field works
- [ ] Password input field works
- [ ] Login button is disabled when empty
- [ ] Login button enables when filled
- [ ] Can login with any email/password

#### Sign Up Page
- [ ] Name input works
- [ ] Email input works
- [ ] Password input works
- [ ] Confirm password works
- [ ] Sign up button works
- [ ] Form validation works

---

### Test 2: Discovery Tab (3 minutes)

#### User Cards
- [ ] First user card displays with photo
- [ ] User name and age visible
- [ ] Bio/description shows
- [ ] Location distance visible
- [ ] Verified badge shows if applicable
- [ ] Interests display in tags

#### Interaction
- [ ] Heart button (❤️) - click to like
- [ ] X button - click to pass
- [ ] Cards progress to next user
- [ ] Can swipe through all 6 users
- [ ] New users available after full loop

#### Edge Cases
- [ ] Try clicking both buttons
- [ ] Try rapid clicking
- [ ] Check card smooth transitions

---

### Test 3: Matches Tab (2 minutes)

#### Matches Grid
- [ ] See all matched users in grid
- [ ] Each match shows photo
- [ ] User name visible
- [ ] Age visible
- [ ] Matches count shows (e.g., "3 matches")

#### Match Cards
- [ ] Can click on any match
- [ ] "Message" button visible
- [ ] Click message button opens chat
- [ ] Close chat returns to matches

---

### Test 4: Chat Tab (5 minutes)

#### Conversation List
- [ ] Multiple conversations visible
- [ ] User photo visible in list
- [ ] User name shows
- [ ] Last message preview shows
- [ ] Timestamp shows (e.g., "5m ago")
- [ ] Green online dot shows if online
- [ ] Unread indicator (pink dot) shows for unread
- [ ] Chat count shows (e.g., "1 unread")

#### Open Conversation
- [ ] Click conversation opens detail view
- [ ] User info shows in header
- [ ] "Active now" status visible
- [ ] Back arrow to return to list

#### **NEW - Video/Audio Call Buttons**
- [ ] Phone button (☎️) visible in header
- [ ] Video button (📹) visible in header
- [ ] Both buttons are clickable

#### Test Audio Call
- [ ] Click phone icon (☎️)
- [ ] Black call screen appears
- [ ] User photo displays large with border
- [ ] User name displays
- [ ] "Audio Call" text shows
- [ ] Call duration timer shows (02:45)
- [ ] Red phone button visible at bottom
- [ ] Click red phone button ends call
- [ ] Returns to chat automatically

#### Test Video Call
- [ ] Click video icon (📹)
- [ ] Black call screen appears
- [ ] User photo displays large
- [ ] "Video Call" text shows (not "Audio Call")
- [ ] Call duration shows
- [ ] Red phone button visible
- [ ] Click to end call
- [ ] Returns to chat

#### Messages
- [ ] Can read all messages
- [ ] Messages from user on left
- [ ] Your messages on right (pink background)
- [ ] Timestamps visible
- [ ] Message text clear and readable

#### Send Message
- [ ] Input field visible at bottom
- [ ] Can type message
- [ ] Send button (pink) visible
- [ ] Send button disabled when empty
- [ ] Send button active when text entered
- [ ] Click send - message adds to thread
- [ ] Message appears on right side
- [ ] Input clears after send
- [ ] Auto-scroll to new message

#### Multiple Conversations
- [ ] Can go back to list
- [ ] Click different conversation
- [ ] Different user loads
- [ ] Different messages load
- [ ] Call buttons work for each user

---

### Test 5: Lounge Tab - BRAND NEW! (3 minutes)

#### Header
- [ ] "Singles Lounge" title visible
- [ ] Online count shows (e.g., "5 people online right now")

#### Online Users Section
- [ ] Online users heading visible
- [ ] 5 user avatars display in horizontal row
- [ ] Each avatar shows green online dot
- [ ] User first names show below avatars
- [ ] Can scroll through users if many

#### Online User Details
- [ ] Each user has profile picture
- [ ] Green dot indicates online status
- [ ] Name truncates nicely if long
- [ ] Avatars are circular

#### Group Messages
- [ ] Multiple messages visible
- [ ] Each message shows user avatar
- [ ] User name visible
- [ ] Message timestamp visible
- [ ] Message content readable
- [ ] Messages are grouped by user
- [ ] Different message authors alternate

#### Send Message to Group
- [ ] Message input field visible
- [ ] Placeholder says "Say hello to the group..."
- [ ] Emoji button visible (😊)
- [ ] Can type message
- [ ] Send button visible
- [ ] Click send - message appears in thread
- [ ] Your message shows with "Alex Chen"
- [ ] Message appears at bottom
- [ ] Auto-scroll to new message
- [ ] Input clears after send

#### Lounge Badge
- [ ] Lounge tab shows badge with "5"
- [ ] Indicates online users count
- [ ] Badge is visible in navigation

---

### Test 6: Account Tab (2 minutes)

#### Profile Section
- [ ] Your photo displays
- [ ] Your name visible ("Alex Chen")
- [ ] Age visible
- [ ] Verified badge shows

#### Stats Section
- [ ] Likes count shows
- [ ] Matches count shows
- [ ] Viewers count shows
- [ ] Each is clickable

#### Preferences Section
- [ ] Age range preferences visible
- [ ] Distance preferences visible
- [ ] Looking for selection visible
- [ ] Can toggle/change settings

#### Settings Section
- [ ] Privacy settings visible
- [ ] Notification settings visible
- [ ] Help option available
- [ ] Terms & Privacy links present
- [ ] Logout button visible

#### Logout
- [ ] Click logout
- [ ] Returns to splash screen
- [ ] Can login again

---

### Test 7: Navigation (1 minute)

#### Bottom Tab Bar
- [ ] All 5 tabs visible:
  - [ ] Discover (Flame icon)
  - [ ] Matches (Heart icon)
  - [ ] Chat (Message icon)
  - [ ] Lounge (Users icon) ← NEW!
  - [ ] Account (Settings icon)

#### Active Tab Indicator
- [ ] Active tab is highlighted (pink)
- [ ] Icon is filled/colored
- [ ] Label is pink
- [ ] Inactive tabs are gray
- [ ] Smooth transition when switching

#### Tab Badges
- [ ] Matches shows "2" badge
- [ ] Chat shows "1" badge
- [ ] Lounge shows "5" badge ← NEW!
- [ ] Account shows no badge

#### Navigation
- [ ] Can click any tab
- [ ] Page loads correctly
- [ ] No lag or delay
- [ ] Back buttons work to detail views

---

### Test 8: Mobile Responsiveness (2 minutes)

#### Desktop View
- [ ] Open on browser (1920x1080)
- [ ] App scales appropriately
- [ ] All features visible
- [ ] No horizontal scroll
- [ ] Bottom nav visible

#### Mobile View
- [ ] Open on mobile device OR
- [ ] Use browser dev tools (F12)
- [ ] Set viewport to iPhone 12 (390x844)
- [ ] App is fully visible
- [ ] No elements cut off
- [ ] Bottom nav accessible
- [ ] Text readable
- [ ] Buttons clickable

#### Tablet View
- [ ] Set viewport to iPad (768x1024)
- [ ] App responds correctly
- [ ] Layout adapts
- [ ] Touch targets still large

#### Rotate Testing
- [ ] Start in portrait
- [ ] Rotate to landscape
- [ ] Rotate back to portrait
- [ ] Layout adapts each time
- [ ] No elements lost

---

### Test 9: Performance (1 minute)

#### Loading
- [ ] App loads quickly
- [ ] No blank screens
- [ ] Smooth transitions between tabs
- [ ] No lag when scrolling
- [ ] No lag when typing messages

#### Images
- [ ] User photos load quickly
- [ ] No broken images
- [ ] Profile pictures aligned correctly
- [ ] Images are properly sized

#### Scrolling
- [ ] Smooth scrolling in lists
- [ ] No jumps or stutters
- [ ] Can scroll to bottom of any list
- [ ] No infinite scrolling issues

---

### Test 10: Visual Design (1 minute)

#### Color Scheme
- [ ] Hot pink is primary color
- [ ] White background is clean
- [ ] Gray text is readable
- [ ] Good contrast overall
- [ ] Green dots for online status stand out

#### Typography
- [ ] Headers are bold and clear
- [ ] Body text is readable
- [ ] Font sizes are appropriate
- [ ] No text overflow issues

#### Spacing
- [ ] Cards have proper padding
- [ ] No cramped UI
- [ ] Whitespace looks intentional
- [ ] Buttons are well-spaced

#### Buttons
- [ ] All buttons are clearly clickable
- [ ] Hover states work
- [ ] Disabled states clear
- [ ] Icon buttons are intuitive
- [ ] Text buttons are readable

---

## Common Test Scenarios

### Scenario 1: New User Journey (5 minutes)
1. Start at splash screen
2. Click "New here? Sign up"
3. Fill out sign-up form
4. Login with credentials
5. Discover users and like some
6. View matches
7. Start chatting with someone
8. Test video/audio calls
9. Check account settings

### Scenario 2: Active User (5 minutes)
1. Login as existing user
2. Browse discovery for new matches
3. Check matches
4. Open chat and test calls
5. Send message in Lounge
6. Update profile settings

### Scenario 3: Feature Showcase (10 minutes)
1. **Discovery:** Like/pass through 3 users
2. **Matches:** Show match grid
3. **Chat:** Open conversation
4. **Calls:** Click phone icon → show call screen → end call
5. **Calls:** Click video icon → show call screen → end call
6. **Lounge:** Show online users → send message to group
7. **Account:** Show profile and stats
8. **Mobile:** Test on actual phone

---

## Keyboard Navigation

- [ ] Can tab between inputs
- [ ] Can submit forms with Enter
- [ ] Escape key closes modals (if any)
- [ ] All interactive elements accessible

---

## Accessibility Testing

- [ ] Can zoom to 200% without breaking layout
- [ ] Text has sufficient contrast
- [ ] Buttons have clear labels
- [ ] Images have alt text
- [ ] Color is not only way to convey info
- [ ] Focus states are visible
- [ ] Can navigate with keyboard

---

## Error Handling

- [ ] Try sending empty message - button disabled
- [ ] Try typing 1000+ characters - see how it handles
- [ ] Try navigating quickly between tabs
- [ ] Try sending messages rapidly
- [ ] Try rapid likes/passes

---

## Final Verification Checklist

### Core Functionality
- [ ] Splash screen → Login → Discovery
- [ ] Discovery swiping works
- [ ] Matches display correctly
- [ ] Chat messaging works
- [ ] **Video call button shows call screen**
- [ ] **Audio call button shows call screen**
- [ ] **Lounge has group chat working**
- [ ] Account settings accessible
- [ ] Logout works

### UI/UX
- [ ] No console errors (F12)
- [ ] No visual glitches
- [ ] All text readable
- [ ] All buttons work
- [ ] Mobile responsive
- [ ] Smooth animations

### Features - NEW!
- [ ] Video call screen appears
- [ ] Audio call screen appears
- [ ] Call duration shows
- [ ] Red phone button ends call
- [ ] Lounge shows 5 online users
- [ ] Lounge group messaging works
- [ ] Online indicators visible
- [ ] User count badge shows

---

## Demo to Client Checklist

### What to Show
- [ ] Login process
- [ ] Discovery browsing
- [ ] Matches system
- [ ] 1-on-1 messaging
- [ ] **Video/Audio call buttons and interface**
- [ ] **Singles Lounge group chat**
- [ ] Profile management
- [ ] Mobile responsiveness

### Talking Points
- "5 new features for group connecting"
- "Video and audio call buttons integrated"
- "Real-time Singles Lounge for group dating"
- "Mobile-first responsive design"
- "Hot pink modern branding"
- "Easy to deploy (30 seconds to Vercel)"

### Demo Duration
- **Quick demo:** 5 minutes
- **Full demo:** 10-15 minutes
- **With code review:** 30 minutes

---

## Debugging Tips

### Check Console (F12)
```javascript
// Look for errors in Console tab
// Should see no red errors
```

### React DevTools (Browser Extension)
```
// Can inspect component state
// Can see component tree
// Can watch re-renders
```

### Network Tab
```
// Check image loading
// Check API calls (if any)
// Look for failed requests
```

### Performance Tab
```
// Monitor load time
// Check for jank/stuttering
// Look at frame rates
```

---

## Production Preparation

After testing, before deploying:

1. [ ] All features working
2. [ ] No console errors
3. [ ] Mobile responsive verified
4. [ ] Performance acceptable
5. [ ] Code committed to GitHub
6. [ ] Ready to push to Vercel

---

## Next: Deploy to Vercel

```bash
# After testing thoroughly
git add .
git commit -m "Add video/audio calls and Singles Lounge"
git push origin main

# Go to vercel.com
# Import your repo
# Click Deploy
# Share the URL with client!
```

---

**Total Test Time:** 20-30 minutes
**Status:** Ready to test ✅
**Version:** 1.0.0

Let's go! 🚀
