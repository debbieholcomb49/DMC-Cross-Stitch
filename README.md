# DMC-Cross-Stitch Web Applications

A collection of modern, user-friendly web applications for productivity and image processing. All applications are built with pure HTML, CSS, and JavaScript - no dependencies or build process required.

## Applications

### 1. Batch Image Converter
Convert color images to pure black & white (binary) without gray shading or shadows. Perfect for creating high-contrast images, line art, and cross-stitch patterns.

**[Open Image Converter](image-converter.html)**

### 2. Prompt Enhancer
Transform basic AI prompts into detailed, effective instructions. Perfect for getting better results from AI assistants, chatbots, and language models.

**[Open Prompt Enhancer](index.html)**

---

## Batch Image Converter

### Features

- **Pure Binary Conversion**: Converts images to pure black & white (no grayscale)
- **Batch Processing**: Convert multiple images at once
- **Adjustable Threshold**: Fine-tune the black/white conversion point (0-255)
- **Multiple Formats**: Export as PNG (best quality) or JPEG (smaller size)
- **Drag & Drop**: Easy file upload with drag and drop support
- **Live Preview**: See thumbnails before conversion
- **Individual/Batch Download**: Download images one by one or all at once
- **Client-Side Processing**: All processing happens in your browser - images never leave your device
- **No Dependencies**: Pure HTML, CSS, and JavaScript

### Quick Start

1. Open `image-converter.html` in your web browser
2. Drag and drop images or click to upload
3. Adjust the threshold slider (default: 128)
4. Click "Convert All"
5. Download your converted images

### How It Works

The converter uses a binary thresholding algorithm:
1. Each pixel is converted to grayscale using the luminosity method
2. If the grayscale value is greater than the threshold, the pixel becomes white (255)
3. If the grayscale value is less than or equal to the threshold, the pixel becomes black (0)
4. Result: Pure black & white image with no gray tones

### Threshold Guide

- **Lower values (0-100)**: More white, less black - good for light images
- **Medium values (100-150)**: Balanced conversion - good for most images
- **Higher values (150-255)**: More black, less white - good for dark images

### Use Cases

- **Cross-Stitch Patterns**: Create simple black & white patterns
- **Line Art**: Convert photos to line art style
- **Logos**: Create high-contrast logos
- **Screen Printing**: Prepare images for screen printing
- **Silhouettes**: Create silhouette effects
- **Coloring Pages**: Generate coloring page templates

---

## Prompt Enhancer

### Features

- **Intelligent Prompt Enhancement**: Automatically improves your prompts with context, structure, and best practices
- **Customizable Options**: Choose which enhancements to apply:
  - Add Context
  - Add Structure
  - Include Examples
  - Add Constraints
  - Specify Tone
  - Output Format
- **Copy & Paste Functionality**: Seamlessly copy enhanced prompts and paste original text
- **Clean, Modern UI**: Responsive design that works on all devices
- **Keyboard Shortcuts**: Fast workflow with keyboard commands
- **No Dependencies**: Pure HTML, CSS, and JavaScript - no build process required

## Quick Start

1. Clone this repository or download the files
2. Open `index.html` in your web browser
3. Start enhancing your prompts!

No installation or setup required - it's a fully client-side application.

## Usage

### Basic Usage

1. **Enter Your Prompt**: Type or paste your basic prompt in the input area
2. **Select Options**: Choose which enhancement options you want to apply
3. **Click "Enhance Prompt"**: Generate your enhanced prompt
4. **Copy**: Click the copy button to copy the enhanced prompt to your clipboard

### Enhancement Options

- **Add Context**: Provides background information and requirements
- **Add Structure**: Organizes the prompt with a logical structure
- **Include Examples**: Adds request for specific examples and demonstrations
- **Add Constraints**: Specifies quality standards and requirements
- **Specify Tone**: Defines the desired tone and style
- **Output Format**: Requests proper formatting and organization

### Keyboard Shortcuts

- **Ctrl/Cmd + Enter**: Enhance the current prompt
- **Escape**: Clear all fields

### Example

**Original Prompt:**
```
Write a story about a cat
```

**Enhanced Prompt:**
```
# Enhanced Prompt

## Original Request
Write a story about a cat

## Context and Requirements
Please consider the following context when responding:
- Provide comprehensive background information
- Consider the broader implications of the request
- Include relevant details that add value to the response

## Structured Approach
Organize your response using this structure:
1. Introduction: Brief overview of the topic
2. Main Content: Detailed exploration of key points
3. Analysis: Critical evaluation and insights
4. Conclusion: Summary and key takeaways

...
```

## File Structure

```
DMC-Cross-Stitch/
├── index.html              # Prompt Enhancer - Main HTML structure
├── styles.css              # Prompt Enhancer - Styling and layout
├── script.js               # Prompt Enhancer - Logic and functionality
├── image-converter.html    # Image Converter - Main HTML structure
├── image-converter.css     # Image Converter - Styling and layout
├── image-converter.js      # Image Converter - Processing logic
└── README.md               # This file
```

## Browser Compatibility

Both applications work in all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

**Image Converter** requires Canvas API support (available in all modern browsers).
**Prompt Enhancer** requires Clipboard API support for copy/paste functionality.

## Features in Detail

### Copy to Clipboard
Click the "Copy" button to instantly copy the enhanced prompt to your clipboard. A notification will confirm the action.

### Paste from Clipboard
Click the "Paste" button to paste text from your clipboard into the input field. This is useful for quickly importing text from other applications.

### Responsive Design
The application automatically adapts to different screen sizes, providing an optimal experience on desktop, tablet, and mobile devices.

### Clean Output Format
Enhanced prompts are formatted using Markdown-style headers and lists, making them easy to read and use.

### Use Cases for Prompt Enhancer

- **AI Chatbots**: Get better responses from ChatGPT, Claude, and other AI assistants
- **Content Creation**: Generate more detailed content briefs
- **Programming**: Create better code generation prompts
- **Research**: Formulate comprehensive research questions
- **Education**: Develop detailed learning prompts
- **Business**: Create professional communication templates

## Tips for Best Results

1. **Be Specific**: Start with a clear, specific request
2. **Choose Relevant Options**: Select enhancements that fit your use case
3. **Iterate**: Experiment with different options to find what works best
4. **Customize**: Edit the enhanced prompt to perfectly fit your needs

## Development

This is a static web application built with:
- HTML5
- CSS3 (with CSS Grid and Flexbox)
- Vanilla JavaScript (ES6+)

No framework or build tools required. Simply edit the files and refresh your browser.

## Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## License

This project is open source and available under the MIT License.

## Author

Created with Claude Code

## Support

If you encounter any issues or have questions, please open an issue on the repository.

---

**Happy Prompting!**
