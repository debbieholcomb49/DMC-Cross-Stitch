// DOM Elements
const inputPrompt = document.getElementById('inputPrompt');
const outputPrompt = document.getElementById('outputPrompt');
const outputSection = document.getElementById('outputSection');
const enhanceBtn = document.getElementById('enhanceBtn');
const clearBtn = document.getElementById('clearBtn');
const copyBtn = document.getElementById('copyBtn');
const pasteBtn = document.getElementById('pasteBtn');
const copyNotification = document.getElementById('copyNotification');

// Enhancement Options
const addContext = document.getElementById('addContext');
const addStructure = document.getElementById('addStructure');
const addExamples = document.getElementById('addExamples');
const addConstraints = document.getElementById('addConstraints');
const addTone = document.getElementById('addTone');
const addFormat = document.getElementById('addFormat');

// Prompt Enhancement Templates
const enhancementTemplates = {
    context: (prompt) => {
        return `Context and Background:\nPlease provide a detailed response to the following request, considering relevant context and background information.\n\nTask: ${prompt}`;
    },

    structure: (prompt) => {
        return `Please follow this structured approach:\n\n1. Understand the request: ${prompt}\n2. Break down the task into key components\n3. Address each component systematically\n4. Provide a comprehensive response`;
    },

    examples: (prompt) => {
        return `Request: ${prompt}\n\nPlease include:\n- Specific examples to illustrate your points\n- Concrete demonstrations where applicable\n- Real-world use cases or scenarios`;
    },

    constraints: (prompt) => {
        return `Task: ${prompt}\n\nConstraints and Requirements:\n- Ensure accuracy and relevance\n- Maintain clarity and conciseness\n- Provide actionable information\n- Consider edge cases and limitations`;
    },

    tone: (prompt) => {
        return `Task: ${prompt}\n\nTone and Style:\n- Use a professional and clear tone\n- Make the content accessible and easy to understand\n- Be precise and informative`;
    },

    format: (prompt) => {
        return `Task: ${prompt}\n\nOutput Format:\n- Organize information in a logical structure\n- Use bullet points or numbered lists where appropriate\n- Include clear headings and sections\n- Provide a summary if the response is lengthy`;
    }
};

// Enhance Prompt Function
function enhancePrompt(originalPrompt) {
    if (!originalPrompt.trim()) {
        return '';
    }

    const selectedOptions = {
        context: addContext.checked,
        structure: addStructure.checked,
        examples: addExamples.checked,
        constraints: addConstraints.checked,
        tone: addTone.checked,
        format: addFormat.checked
    };

    // Build the enhanced prompt
    let enhancedPrompt = '';
    const sections = [];

    // Add introduction
    enhancedPrompt += '# Enhanced Prompt\n\n';
    enhancedPrompt += `## Original Request\n${originalPrompt}\n\n`;

    // Add selected enhancements
    if (selectedOptions.context) {
        sections.push(`## Context and Requirements\nPlease consider the following context when responding:\n- Provide comprehensive background information\n- Consider the broader implications of the request\n- Include relevant details that add value to the response`);
    }

    if (selectedOptions.structure) {
        sections.push(`## Structured Approach\nOrganize your response using this structure:\n1. Introduction: Brief overview of the topic\n2. Main Content: Detailed exploration of key points\n3. Analysis: Critical evaluation and insights\n4. Conclusion: Summary and key takeaways`);
    }

    if (selectedOptions.examples) {
        sections.push(`## Examples and Illustrations\nInclude:\n- Specific, relevant examples\n- Step-by-step demonstrations where applicable\n- Real-world scenarios and use cases\n- Visual descriptions if helpful`);
    }

    if (selectedOptions.constraints) {
        sections.push(`## Quality Standards\nEnsure the response meets these criteria:\n- Accuracy: Provide factually correct information\n- Completeness: Address all aspects of the request\n- Clarity: Use clear, understandable language\n- Practicality: Include actionable insights`);
    }

    if (selectedOptions.tone) {
        sections.push(`## Tone and Style Guidelines\n- Maintain a professional yet approachable tone\n- Use clear, concise language\n- Avoid jargon unless necessary (explain when used)\n- Be engaging and informative`);
    }

    if (selectedOptions.format) {
        sections.push(`## Output Format\nStructure your response with:\n- Clear headings and subheadings\n- Bullet points or numbered lists for clarity\n- Proper paragraphing for readability\n- Visual separation between different sections`);
    }

    // If no options selected, provide a basic enhancement
    if (sections.length === 0) {
        enhancedPrompt += `## Task\n${originalPrompt}\n\nPlease provide a comprehensive and well-structured response.`;
    } else {
        enhancedPrompt += sections.join('\n\n');
    }

    // Add final instruction
    enhancedPrompt += '\n\n---\n\n';
    enhancedPrompt += 'Please provide a thorough response that addresses all the above requirements.';

    return enhancedPrompt;
}

// Event Listeners
enhanceBtn.addEventListener('click', () => {
    const originalText = inputPrompt.value.trim();

    if (!originalText) {
        alert('Please enter a prompt to enhance.');
        return;
    }

    // Disable button during processing
    enhanceBtn.disabled = true;
    enhanceBtn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" style="animation: spin 1s linear infinite;">
            <style>
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            </style>
            <path d="M8 0a8 8 0 1 0 8 8A8 8 0 0 0 8 0zM8 14a6 6 0 1 1 6-6 6 6 0 0 1-6 6z" opacity="0.4"/>
            <path d="M8 0a8 8 0 0 1 8 8h-2a6 6 0 0 0-6-6V0z"/>
        </svg>
        Enhancing...
    `;

    // Simulate processing delay for better UX
    setTimeout(() => {
        const enhanced = enhancePrompt(originalText);
        outputPrompt.textContent = enhanced;
        outputSection.style.display = 'block';
        outputSection.classList.add('animate');

        // Reset button
        enhanceBtn.disabled = false;
        enhanceBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"/>
            </svg>
            Enhance Prompt
        `;

        // Scroll to output
        outputSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 500);
});

clearBtn.addEventListener('click', () => {
    inputPrompt.value = '';
    outputPrompt.textContent = '';
    outputSection.style.display = 'none';
    inputPrompt.focus();
});

// Copy to Clipboard Function
copyBtn.addEventListener('click', async () => {
    const textToCopy = outputPrompt.textContent;

    if (!textToCopy) {
        return;
    }

    try {
        await navigator.clipboard.writeText(textToCopy);
        showCopyNotification();

        // Visual feedback on button
        const originalHTML = copyBtn.innerHTML;
        copyBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z"/>
            </svg>
            Copied!
        `;

        setTimeout(() => {
            copyBtn.innerHTML = originalHTML;
        }, 2000);
    } catch (err) {
        console.error('Failed to copy text: ', err);

        // Fallback for older browsers
        fallbackCopy(textToCopy);
    }
});

// Paste from Clipboard Function
pasteBtn.addEventListener('click', async () => {
    try {
        const text = await navigator.clipboard.readText();
        inputPrompt.value = text;
        inputPrompt.focus();

        // Visual feedback
        const originalHTML = pasteBtn.innerHTML;
        pasteBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z"/>
            </svg>
            Pasted!
        `;

        setTimeout(() => {
            pasteBtn.innerHTML = originalHTML;
        }, 1500);
    } catch (err) {
        console.error('Failed to read clipboard: ', err);
        alert('Unable to read from clipboard. Please paste manually using Ctrl+V (or Cmd+V on Mac).');
    }
});

// Show copy notification
function showCopyNotification() {
    copyNotification.classList.add('show');
    setTimeout(() => {
        copyNotification.classList.remove('show');
    }, 2000);
}

// Fallback copy method for older browsers
function fallbackCopy(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();

    try {
        document.execCommand('copy');
        showCopyNotification();
    } catch (err) {
        console.error('Fallback copy failed: ', err);
        alert('Failed to copy to clipboard. Please copy manually.');
    }

    document.body.removeChild(textArea);
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter to enhance
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        if (inputPrompt.value.trim()) {
            enhanceBtn.click();
        }
    }

    // Escape to clear
    if (e.key === 'Escape') {
        if (outputSection.style.display !== 'none') {
            clearBtn.click();
        }
    }
});

// Auto-focus input on load
window.addEventListener('load', () => {
    inputPrompt.focus();
});
