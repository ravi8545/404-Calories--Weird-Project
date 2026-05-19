# 🍕 404 calories- Food Delivery But Emotionally Damaging 💀

A deliberately cursed food delivery app created for the "Unhinged UI / UX Crimes" competition. This is a **intentionally frustrating** student project with chaotic styling, funny popups, and maximum UX crimes—but it still works!

## 🎯 Project Features

### ✨ Cursed UX Features Implemented:

1. **Moving Login Button** 🎯
   - Login button shifts position when mouse gets near
   - Still eventually clickable (unlike real nightmare scenarios)
   - Fake loading screen shows "Verifying your emotional stability..."

2. **Fake Loading Screens** ⏳
   - 2-3 second loading after: Login, Add to Cart, Checkout
   - Hilarious messages like "Processing your despair..."
   - Weird spinning animation that defies physics

3. **Random Useless Popups** 🎪
   - Examples: "Are you emotionally prepared for this burger?"
   - "This pizza contains responsibility."
   - "System thinks you deserve fries."
   - Intentionally TINY close buttons

4. **Confusing Cart Buttons** 🔀
   - Add and Remove buttons are swapped visually (but work correctly)
   - Maximum confusion, minimum functionality loss

5. **Multiple Checkout Confirmations** ✅
   - "Are you sure?" → "Really sure?" → "Financially stable enough?"
   - Each confirmation level is its own popup
   - User needs to confirm 6 times before checkout!

6. **Fake Captcha** 🤖
   - "Select all images that contain HAPPINESS"
   - Any selection works (because it's all fake!)
   - Ridiculous emojis instead of actual images

7. **Fake Banner Ads** 📢
   - "Doctors hate this sandwich!"
   - "You won 3 onions (non-transferable)"
   - "Click here to become a potato"
   - Shake around the page randomly

8. **Random Notification Toasts** 📱
   - "Your salad is judging you."
   - "Chef is emotionally unavailable."
   - "Your wallet is crying."
   - Appear at random screen corners

9. **Horizontal Scrolling Sections** 📜
   - Category menu scrolls horizontally in an annoying way
   - Styled with cursed colors and gradients

10. **Intentionally Ugly Color Palette** 🎨
    - Hot Pink (#ff006e)
    - Neon Cyan (#00f5ff)
    - Mustard Yellow (#ffbe0b)
    - Black borders and shadows everywhere
    - Tilted cards and misaligned text


## 🚀 How to Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Visit `http://localhost:5173` to experience the chaos!

## 📁 New Files Added

### Components:
- `src/components/FakeLoadingScreen/` - Fake loading overlay
- `src/components/UselessPopup/` - Random funny popups
- `src/components/NotificationToast/` - Random toast notifications
- `src/components/FakeCaptcha/` - Fake CAPTCHA screen
- `src/components/FakeAds/` - Random banner ads
- `src/utils/uselessPopups.js` - List of funny messages

### CSS Files:
- All components have their own `.css` files with cursed styling

## 📝 Modified Files

- `src/App.jsx` - Added popup/toast management and FakeAds component
- `src/index.css` - Cursed global color palette and animations
- `src/components/LoginPopup/` - Moving button + fake loading
- `src/components/Navbar/` - Cursed gradient background and styling
- `src/components/Header/` - Colorful gradient and funny title
- `src/components/FoodItem/` - Confusing cart buttons, tilted cards
- `src/components/ExploreMenu/` - Horizontal scrolling, cursed colors
- `src/components/FoodDisplay/` - Staggered animations and styling
- `src/pages/Cart/` - Cursed styling with horizontal scroll demo
- `src/pages/PlaceOrder/` - Multiple confirmations + CAPTCHA + loading
- `package.json` - Changed project name to "khana-exe-cursed-delivery"

## 🎮 Main User Flow (Still Works!)

1. **Login** → Moving button (fake loading) → Popup confirmations
2. **Browse Food** → Confusing cart buttons → Add to cart
3. **View Cart** → See confusing buttons + fake ads + toasts
4. **Checkout** → Multiple confirmations → Fake CAPTCHA → Fake loading → Success!

## 💡 Design Philosophy

- **Functional > Beautiful**: Everything still works, just annoying
- **Student Project Vibes**: Looks like someone's chaotic hackathon submission
- **No Malicious Code**: Just frustrating UX, nothing dangerous
- **Frontend Only**: No backend, all React state/localStorage
- **Beginner Friendly**: Simple architecture, easy to understand

## 🎨 Color Palette

```css
--cursed-pink: #ff006e;      /* Hot pink */
--cursed-cyan: #00f5ff;      /* Neon cyan */
--cursed-yellow: #ffbe0b;    /* Mustard yellow */
--dark: #262626;             /* Dark gray */
```

## 🎯 Competition Checklist

✅ Minimum 3 screens/pages (Login, Browse, Cart, Checkout)
✅ One complete working user flow
✅ App remains functional
✅ UX is frustrating, not impossible
✅ No NSFW/offensive content
✅ No malicious scripts
✅ No browser/device crashing
✅ Original UI design (not copied template)

## 🤣 Funny Popup Examples

- "Are you emotionally prepared for this burger?"
- "This pizza contains responsibility."
- "Your salad is judging you."
- "Chef is emotionally unavailable."
- "This naan sees into your soul."
- "Your wallet is crying."
- "System thinks you deserve fries."



**Made with ❌ love and 🎪 chaos for the Unhinged UI/UX Crimes competition!**

This app proves that you can make something deliberately frustrating while keeping it functional. It's the kind of project you'd show at a hackathon and everyone would laugh at your terrible design choices.

**Remember**: This is intentionally bad UX. Don't use these patterns in production! 😄



