# College Sport Fiesta 2026 - Multi-Program Website

## Website Structure

This is a comprehensive multi-page website for the College Sport Fiesta 2026 with separate sections for all programs.

### Pages Included:

1. **index.html** - Main homepage with program navigation
2. **diploma.html** - Diploma programs (Computer, Mechanical, Electrical, Civil)
3. **degree.html** - Degree programs (Computer Engg., Computer Science, Mechanical, Electrical)
4. **bpharmacy.html** - B.Pharmacy program
5. **dpharmacy.html** - D.Pharmacy program
6. **teachers.html** - Faculty/Teachers sports events
7. **styles.css** - Complete styling for all pages
8. **script.js** - Interactive functionality

## Features Implemented:

### ✅ All Requirements Met:

1. **Multiple Programs** - Separate webpages for:
   - Diploma (4 branches)
   - Degree (4 branches)
   - B.Pharmacy
   - D.Pharmacy
   - Teachers/Faculty

2. **Sports Categories**:
   - Boys Sports Events
   - Girls Sports Events
   - Mixed/Co-ed Sports Events
   - Faculty-specific sports

3. **Registration System**:
   - Each sport has a "Register Now" button
   - Links to Google Forms (placeholder URLs included)
   - Registration deadline: March 10, 2026, 11:59 PM
   - Automatic deadline checking and alerts

4. **Points Tables**:
   - Separate points table for each program
   - Department-wise/Year-wise standings
   - Real-time display of:
     * Gold, Silver, Bronze medals
     * Total points
     * Current ranking
     * Status badges
   - Expandable sport-wise results

### 🎨 Design Features:

- **Professional & Modern**: Clean, gradient-based design
- **Fully Responsive**: Works on mobile, tablet, and desktop
- **User-Friendly Navigation**: Fixed navbar with smooth scrolling
- **Interactive Elements**:
  - Countdown timer to event
  - Hover effects and animations
  - Accordion for detailed results
  - Smooth page transitions

### 📱 Responsive Design:

- Mobile-first approach
- Hamburger menu for mobile devices
- Optimized tables for small screens
- Touch-friendly buttons and links

## How to Use:

### 1. Setting Up:

1. Extract all files to a folder
2. Keep all files in the same directory:
   - index.html
   - diploma.html
   - degree.html
   - bpharmacy.html
   - dpharmacy.html
   - teachers.html
   - styles.css
   - script.js

### 2. Adding Google Form Links:

Replace `https://forms.google.com/your-form-link` with your actual Google Form URLs in each HTML file.

**Example:**
```html
<!-- Change this: -->
<a href="https://forms.google.com/your-form-link" target="_blank" class="register-btn">Register Now</a>

<!-- To this: -->
<a href="https://forms.google.com/d/e/YOUR_ACTUAL_FORM_ID/viewform" target="_blank" class="register-btn">Register Now</a>
```

### 3. Adding Images:

Find placeholders marked like `[Add your banner image here]` and replace with:

```html
<img src="path/to/your/image.jpg" alt="Description" style="width: 100%; height: 100%; object-fit: cover; border-radius: 15px;">
```

**Recommended Image Sizes:**
- Banner images: 800x600px
- Gallery images: 600x400px
- Hero images: 1200x600px

### 4. Updating Points Tables:

To update points in the tables, simply edit the numbers in the HTML files:

```html
<td>8</td> <!-- Gold medals -->
<td>6</td> <!-- Silver medals -->
<td>4</td> <!-- Bronze medals -->
<td class="points"><strong>142</strong></td> <!-- Total points -->
```

### 5. Customization:

**Colors:** Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #2563eb;
    --secondary-color: #7c3aed;
    --accent-color: #f59e0b;
    /* Change these to your college colors */
}
```

**Event Date:** Change the countdown date in `script.js`:
```javascript
const eventDate = new Date('2026-03-15T08:00:00').getTime();
```

**Registration Deadline:** Update in `script.js`:
```javascript
const deadline = new Date('2026-03-10T23:59:59').getTime();
```

### 6. Contact Information:

Update contact details in the footer and contact sections of each page:
- Email addresses
- Phone numbers
- Address
- Social media links

## Points System Explained:

- 🥇 1st Place: 10 points
- 🥈 2nd Place: 7 points
- 🥉 3rd Place: 5 points
- 🎖️ Participation: 2 points

## Important Notes:

1. **Registration Deadline**: The website automatically displays warnings when approaching the deadline
2. **Closed Registrations**: After the deadline, registration buttons automatically disable
3. **Mobile Compatibility**: Tested on all major mobile devices
4. **Browser Support**: Works on Chrome, Firefox, Safari, Edge

## File Structure:

```
sport-fiesta-website/
├── index.html          (Homepage)
├── diploma.html        (Diploma programs)
├── degree.html         (Degree programs)
├── bpharmacy.html      (B.Pharmacy)
├── dpharmacy.html      (D.Pharmacy)
├── teachers.html       (Faculty sports)
├── styles.css          (All styling)
├── script.js           (JavaScript functionality)
└── README.md           (This file)
```

## Deployment:

### Option 1: GitHub Pages
1. Create a GitHub repository
2. Upload all files
3. Enable GitHub Pages in repository settings
4. Your site will be live at: `https://yourusername.github.io/repository-name`

### Option 2: Web Hosting
1. Upload all files to your web hosting service
2. Maintain the file structure
3. Access via your domain

### Option 3: Local Testing
1. Simply open `index.html` in any web browser
2. All features will work locally

## Support:

For any questions or modifications needed, refer to the inline comments in the code files.

## License:

Free to use and modify for your college sports event.

---

**Version:** 1.0  
**Last Updated:** February 2026  
**Developed for:** College Sport Fiesta 2026
