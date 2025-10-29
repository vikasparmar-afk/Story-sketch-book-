# StorySketch Book 📖✨

A beautiful, minimal web application where you can write stories and draw sketches side by side, then save both together as one file.

## Features

### ✍️ Story Writing
- Rich text editor powered by Quill.js
- Format your text with headers, bold, italic, underline, and more
- Add colors and backgrounds to your text
- Create ordered and bulleted lists
- Clean, distraction-free writing experience

### 🎨 Sketch Drawing
- Interactive canvas powered by Fabric.js
- Drawing tools:
  - ✏️ **Pencil** - Draw with any color
  - 🧹 **Eraser** - Remove parts of your drawing
  - 🎨 **Color Picker** - Choose from any color
  - 📏 **Brush Size** - Adjust from 1px to 50px
  - 🗑️ **Clear Canvas** - Start fresh

### 💾 Save & Load
- **Save** - Export your story and sketch together as a JSON file
- **Load** - Import previously saved work
- **Auto-save** - Automatic backup to browser storage every 30 seconds
- **Clear All** - Reset both story and sketch

### ⌨️ Keyboard Shortcuts
- `Ctrl/Cmd + S` - Save your work
- `Ctrl/Cmd + O` - Load saved work

## How to Use

1. **Open the Application**
   - Simply open `index.html` in any modern web browser
   - No installation or server required!

2. **Write Your Story**
   - Click in the "Your Story" panel on the left
   - Start typing your story
   - Use the toolbar to format your text

3. **Draw Your Sketch**
   - Click in the "Your Sketch" panel on the right
   - Use the drawing tools to create your artwork
   - Change colors and brush sizes as needed

4. **Save Your Work**
   - Click the "💾 Save" button
   - A JSON file will be downloaded with both your story and sketch
   - The file is named with a timestamp for easy organization

5. **Load Previous Work**
   - Click the "📂 Load" button
   - Select a previously saved JSON file
   - Both your story and sketch will be restored

## Technical Details

### Technologies Used
- **HTML5** - Structure
- **CSS3** - Styling with modern gradients and animations
- **JavaScript (ES6+)** - Functionality
- **Quill.js** - Rich text editor
- **Fabric.js** - Canvas drawing library
- **Google Fonts** - Poppins and Caveat fonts

### File Structure
```
/
├── index.html      # Main HTML file
├── styles.css      # All styling
├── app.js          # Application logic
└── README.md       # This file
```

### Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Any modern browser with ES6 support

## Design Features

- **Clean & Minimal** - Distraction-free interface
- **Beautiful Gradients** - Purple gradient background
- **Smooth Animations** - Subtle transitions and effects
- **Responsive Design** - Works on desktop and tablet
- **Custom Scrollbars** - Styled to match the theme
- **Notification System** - Visual feedback for actions

## Auto-Save Feature

The application automatically saves your work to browser's localStorage every 30 seconds. When you reload the page, you'll be prompted to restore your auto-saved work.

## Tips

1. **Save Regularly** - Use `Ctrl/Cmd + S` to save your work frequently
2. **Experiment with Colors** - Try different colors for both text and drawings
3. **Use Headers** - Organize your story with different header levels
4. **Adjust Brush Size** - Use smaller sizes for details, larger for filling
5. **Eraser Tool** - Switch to white color to erase parts of your drawing

## Future Enhancements

Potential features for future versions:
- Export as PDF with both story and sketch
- Multiple pages support
- Image upload for reference
- Collaboration features
- Cloud storage integration
- More drawing tools (shapes, text on canvas)

## License

This project is open source and available for personal and educational use.

---

**Enjoy creating your stories and sketches!** 🎨📝
