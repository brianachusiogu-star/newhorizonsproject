// script.js

let monacoEditor = null;

require.config({ paths: { vs: 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.44.0/min/vs' } });

require(['vs/editor/editor.main'], function () {
    monacoEditor = monaco.editor.create(document.getElementById('monaco-editor-container'), {
        value: '',
        language: 'html',
        theme: 'vs-dark',
        fontSize: 14,
        fontFamily: 'Consolas, "Courier New", monospace',
        lineHeight: 21,
        minimap: { enabled: true },
        automaticLayout: true,
        wordWrap: 'off',
        scrollBeyondLastLine: false,
        renderLineHighlight: 'all',
        cursorBlinking: 'blink',
        cursorStyle: 'line',
        tabSize: 4,
        insertSpaces: true,
        autoClosingBrackets: 'always',
        autoClosingQuotes: 'always',
        suggestOnTriggerCharacters: true,
        quickSuggestions: { other: true, comments: false, strings: true },
        acceptSuggestionOnEnter: 'on',
        snippetSuggestions: 'top',
        suggest: { showKeywords: true, showSnippets: true }
    });

    // Register extra HTML snippets (!, href, etc.)
    monaco.languages.registerCompletionItemProvider('html', {
        provideCompletionItems: (model, position) => {
            const word = model.getWordUntilPosition(position);
            const range = {
                startLineNumber: position.lineNumber,
                endLineNumber: position.lineNumber,
                startColumn: word.startColumn,
                endColumn: word.endColumn
            };

            const suggestions = [
                {
                    label: '!',
                    kind: monaco.languages.CompletionItemKind.Snippet,
                    insertText: '<!DOCTYPE html>\n<html lang="en">\n<head>\n\t<meta charset="UTF-8">\n\t<meta name="viewport" content="width=device-width, initial-scale=1.0">\n\t<title>${1:Document}</title>\n</head>\n<body>\n\t$0\n</body>\n</html>',
                    insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                    documentation: 'HTML5 boilerplate',
                    range
                },
                { label: 'h1', kind: monaco.languages.CompletionItemKind.Snippet, insertText: '<h1>$1</h1>', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'Heading 1', range },
                { label: 'h2', kind: monaco.languages.CompletionItemKind.Snippet, insertText: '<h2>$1</h2>', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'Heading 2', range },
                { label: 'h3', kind: monaco.languages.CompletionItemKind.Snippet, insertText: '<h3>$1</h3>', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'Heading 3', range },
                { label: 'a', kind: monaco.languages.CompletionItemKind.Snippet, insertText: '<a href="${1:#}">$2</a>', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'Anchor tag', range },
                { label: 'href', kind: monaco.languages.CompletionItemKind.Snippet, insertText: 'href="${1:#}"', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'href attribute', range },
                { label: 'img', kind: monaco.languages.CompletionItemKind.Snippet, insertText: '<img src="${1}" alt="${2}" />', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'Image tag', range },
                { label: 'div', kind: monaco.languages.CompletionItemKind.Snippet, insertText: '<div class="${1}">\n\t$0\n</div>', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'Div block', range },
                { label: 'p', kind: monaco.languages.CompletionItemKind.Snippet, insertText: '<p>$1</p>', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'Paragraph', range },
                { label: 'ul', kind: monaco.languages.CompletionItemKind.Snippet, insertText: '<ul>\n\t<li>$1</li>\n</ul>', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'Unordered list', range },
                { label: 'ol', kind: monaco.languages.CompletionItemKind.Snippet, insertText: '<ol>\n\t<li>$1</li>\n</ol>', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'Ordered list', range },
                { label: 'li', kind: monaco.languages.CompletionItemKind.Snippet, insertText: '<li>$1</li>', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'List item', range },
                { label: 'form', kind: monaco.languages.CompletionItemKind.Snippet, insertText: '<form action="${1}" method="${2:post}">\n\t$0\n</form>', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'Form', range },
                { label: 'input', kind: monaco.languages.CompletionItemKind.Snippet, insertText: '<input type="${1:text}" name="${2}" placeholder="${3}" />', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'Input field', range },
                { label: 'button', kind: monaco.languages.CompletionItemKind.Snippet, insertText: '<button type="${1:button}">$2</button>', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'Button', range },
                { label: 'link', kind: monaco.languages.CompletionItemKind.Snippet, insertText: '<link rel="stylesheet" href="${1:style.css}">', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'CSS link tag', range },
                { label: 'script', kind: monaco.languages.CompletionItemKind.Snippet, insertText: '<script src="${1}"></script>', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'Script tag', range },
                { label: 'meta', kind: monaco.languages.CompletionItemKind.Snippet, insertText: '<meta name="${1}" content="${2}">', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'Meta tag', range },
                { label: 'table', kind: monaco.languages.CompletionItemKind.Snippet, insertText: '<table>\n\t<thead>\n\t\t<tr>\n\t\t\t<th>$1</th>\n\t\t</tr>\n\t</thead>\n\t<tbody>\n\t\t<tr>\n\t\t\t<td>$2</td>\n\t\t</tr>\n\t</tbody>\n</table>', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'Table', range },
                { label: 'nav', kind: monaco.languages.CompletionItemKind.Snippet, insertText: '<nav>\n\t$0\n</nav>', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'Nav element', range },
                { label: 'section', kind: monaco.languages.CompletionItemKind.Snippet, insertText: '<section>\n\t$0\n</section>', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'Section element', range },
                { label: 'header', kind: monaco.languages.CompletionItemKind.Snippet, insertText: '<header>\n\t$0\n</header>', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'Header element', range },
                { label: 'footer', kind: monaco.languages.CompletionItemKind.Snippet, insertText: '<footer>\n\t$0\n</footer>', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'Footer element', range },
                { label: 'span', kind: monaco.languages.CompletionItemKind.Snippet, insertText: '<span class="${1}">$2</span>', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'Span element', range },
            ];
            return { suggestions };
        }
    });

    // Update cursor position in status bar
    monacoEditor.onDidChangeCursorPosition((e) => {
        document.getElementById('status-line-col').textContent = `Ln ${e.position.lineNumber}, Col ${e.position.column}`;
    });

    // Init everything else after Monaco is ready
    document.addEventListener('DOMContentLoaded', () => {});
    initAll();
});

function initAll() {
    initResizers();
    renderExplorer();
    initActivityBar();
    initTerminal();
    initKeyboardShortcuts();
    initContextMenu();
    initDropdowns();
}

function initResizers() {
    const sidebar = document.getElementById('sidebar');
    const sidebarResizer = document.getElementById('sidebar-resizer');
    const bottomPanel = document.getElementById('bottom-panel');
    const panelResizer = document.getElementById('panel-resizer');

    let isResizingSidebar = false;
    let isResizingPanel = false;

    sidebarResizer.addEventListener('mousedown', (e) => {
        isResizingSidebar = true;
        sidebarResizer.classList.add('active');
        document.body.style.cursor = 'ew-resize';
        e.preventDefault();
    });

    panelResizer.addEventListener('mousedown', (e) => {
        isResizingPanel = true;
        panelResizer.classList.add('active');
        document.body.style.cursor = 'ns-resize';
        e.preventDefault();
    });

    window.addEventListener('mousemove', (e) => {
        if (isResizingSidebar) {
            const newWidth = e.clientX - 48;
            if (newWidth > 150 && newWidth < 600) sidebar.style.width = newWidth + 'px';
        } else if (isResizingPanel) {
            const bottomOffset = window.innerHeight - e.clientY - 22;
            if (bottomOffset > 100 && bottomOffset < window.innerHeight - 200)
                bottomPanel.style.height = bottomOffset + 'px';
        }
    });

    window.addEventListener('mouseup', () => {
        if (isResizingSidebar) { isResizingSidebar = false; sidebarResizer.classList.remove('active'); document.body.style.cursor = 'default'; }
        if (isResizingPanel) { isResizingPanel = false; panelResizer.classList.remove('active'); document.body.style.cursor = 'default'; }
    });
}

// --- File System State ---
const fileSystem = {
    id: "root", name: "vscode-clone-project", type: "folder", expanded: true,
    children: [
        { id: "1", name: "index.html", type: "file", language: "html", content: "<!DOCTYPE html>\n<html>\n<head>\n  <title>Clone</title>\n</head>\n<body>\n  <h1>Hello World</h1>\n</body>\n</html>" },
        { id: "2", name: "style.css", type: "file", language: "css", content: "body {\n  background-color: #1e1e1e;\n  color: #d4d4d4;\n}" },
        { id: "3", name: "script.js", type: "file", language: "javascript", content: "console.log('Welcome to JS');\n\nfunction init() {\n  // do something\n}" },
        { id: "4", name: "src", type: "folder", expanded: false, children: [
            { id: "5", name: "utils.js", type: "file", language: "javascript", content: "export function add(a, b) { return a + b; }" }
        ]}
    ]
};

let openTabs = [];
let activeTabId = null;

// --- Context Menu ---
function initContextMenu() {
    const contextMenu = document.createElement('div');
    contextMenu.className = 'context-menu';
    contextMenu.innerHTML = `
        <div class="context-item" id="ctx-new-file">New File</div>
        <div class="context-item" id="ctx-new-folder">New Folder</div>
        <div class="context-separator"></div>
        <div class="context-item" id="ctx-rename">Rename</div>
        <div class="context-item" id="ctx-delete">Delete</div>
    `;
    document.body.appendChild(contextMenu);

    let activeNodeForContext = null;

    document.getElementById('sidebar-content').addEventListener('contextmenu', (e) => {
        e.preventDefault();
        const row = e.target.closest('.tree-node-row');
        if (row) {
            document.querySelectorAll('.tree-node-row').forEach(r => r.classList.remove('active'));
            row.classList.add('active');
            const nameNode = row.querySelector('span');
            if (nameNode) activeNodeForContext = findNodeByName(fileSystem, nameNode.textContent);
        } else {
            activeNodeForContext = fileSystem;
        }
        contextMenu.style.display = 'block';
        contextMenu.style.left = e.pageX + 'px';
        contextMenu.style.top = e.pageY + 'px';
    });

    document.addEventListener('click', () => {
        contextMenu.style.display = 'none';
        document.querySelectorAll('.tree-node-row').forEach(r => r.classList.remove('active'));
    });

    document.getElementById('ctx-new-file').addEventListener('click', () => {
        const name = prompt("Enter file name:");
        if (name && activeNodeForContext) {
            const parent = activeNodeForContext.type === 'folder' ? activeNodeForContext : fileSystem;
            if (!parent.children) parent.children = [];
            parent.children.push({ id: Date.now().toString(), name, type: 'file', content: '' });
            renderExplorer();
        }
    });

    document.getElementById('ctx-delete').addEventListener('click', () => {
        if (activeNodeForContext && activeNodeForContext.id !== 'root') {
            if (confirm(`Delete '${activeNodeForContext.name}'?`)) {
                removeNode(fileSystem, activeNodeForContext.id);
                closeTab(activeNodeForContext.id);
                renderExplorer();
            }
        }
    });
}

function findNodeByName(node, name) {
    if (node.name === name) return node;
    if (node.children) for (let c of node.children) { const f = findNodeByName(c, name); if (f) return f; }
    return null;
}

function removeNode(parent, id) {
    if (parent.children) {
        const i = parent.children.findIndex(c => c.id === id);
        if (i > -1) { parent.children.splice(i, 1); return true; }
        for (let c of parent.children) if (removeNode(c, id)) return true;
    }
    return false;
}

// --- Keyboard Shortcuts ---
function initKeyboardShortcuts() {
    window.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey) {
            switch (e.key.toLowerCase()) {
                case 's':
                    e.preventDefault();
                    if (monacoEditor) {
                        const container = document.getElementById('monaco-editor-container');
                        container.style.opacity = '0.5';
                        setTimeout(() => container.style.opacity = '1', 150);
                    }
                    break;
                case 'p':
                    e.preventDefault();
                    const query = prompt("Quick Open file by name:");
                    if (query) { const node = findNodeByName(fileSystem, query); if (node && node.type === 'file') openFile(node); else alert('File not found!'); }
                    break;
                case '`':
                    e.preventDefault();
                    const panel = document.getElementById('bottom-panel');
                    panel.style.display = panel.style.display === 'none' ? 'flex' : 'none';
                    break;
            }
        }
    });
}

// --- Terminal ---
function initTerminal() {
    const termInput = document.getElementById('terminal-input');
    const termOutput = document.getElementById('terminal-output');
    const panelContent = document.getElementById('terminal-content');

    termInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const cmd = termInput.value.trim();
            if (cmd) {
                termOutput.innerHTML += `<div><span class="prompt">PS C:\\Users\\remyf\\vscode-clone&gt;</span> ${escapeHtml(cmd)}</div>`;
                processCommand(cmd, termOutput);
                termInput.value = '';
                panelContent.scrollTop = panelContent.scrollHeight;
            }
        }
    });
}

function processCommand(cmd, outputEl) {
    const args = cmd.split(' ');
    const command = args[0].toLowerCase();
    const outputDiv = document.createElement('div');
    outputDiv.style.marginBottom = '5px';

    if (command === 'help') {
        outputDiv.innerHTML = `Available commands:<br>help - Show this message<br>clear - Clear the terminal<br>echo - Print text`;
    } else if (command === 'clear') {
        outputEl.innerHTML = ''; return;
    } else if (command === 'echo') {
        outputDiv.textContent = args.slice(1).join(' ');
    } else {
        outputDiv.innerHTML = `<span style="color:#f48771;">'${escapeHtml(command)}' is not recognized.</span>`;
    }
    if (outputDiv.innerHTML) outputEl.appendChild(outputDiv);
}

function escapeHtml(unsafe) {
    return unsafe.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;");
}

// --- Activity Bar ---
function initActivityBar() {
    const activityIcons = document.querySelectorAll('.activity-top .activity-icon');
    const sidebarTitle = document.getElementById('sidebar-title');
    const sidebarContent = document.getElementById('sidebar-content');

    activityIcons.forEach(icon => {
        icon.addEventListener('click', () => {
            activityIcons.forEach(i => i.classList.remove('active'));
            icon.classList.add('active');
            const panel = icon.getAttribute('data-panel');
            sidebarTitle.textContent = panel.replace('-', ' ').toUpperCase();
            if (panel === 'explorer') renderExplorer();
            else sidebarContent.innerHTML = `<div style="padding:20px;text-align:center;color:#858585;"><i class="${icon.querySelector('i').className}" style="font-size:48px;margin-bottom:15px;display:block;"></i><p>Mock ${panel} panel.</p></div>`;
        });
    });
}

// --- Explorer ---
function renderExplorer() {
    const sidebarContent = document.getElementById('sidebar-content');
    sidebarContent.innerHTML = '';
    sidebarContent.appendChild(createTreeNode(fileSystem, 0));
}

function createTreeNode(node, depth) {
    const el = document.createElement('div');
    el.className = 'tree-node';
    const nodeRow = document.createElement('div');
    nodeRow.className = 'tree-node-row';
    nodeRow.style.paddingLeft = (depth * 15 + 10) + 'px';

    const iconEl = document.createElement('i');
    if (node.type === 'folder') {
        iconEl.className = node.expanded ? 'fa-solid fa-chevron-down folder-icon' : 'fa-solid fa-chevron-right folder-icon';
        iconEl.style.marginRight = '5px'; iconEl.style.width = '12px';
    } else {
        if (node.name.endsWith('.html')) iconEl.className = 'fa-brands fa-html5 file-icon html-icon';
        else if (node.name.endsWith('.css')) iconEl.className = 'fa-brands fa-css3-alt file-icon css-icon';
        else if (node.name.endsWith('.js')) iconEl.className = 'fa-brands fa-js file-icon js-icon';
        else iconEl.className = 'fa-regular fa-file file-icon';
        iconEl.style.marginRight = '5px'; iconEl.style.width = '14px'; iconEl.style.textAlign = 'center';
    }

    const nameEl = document.createElement('span');
    nameEl.textContent = node.name;
    nodeRow.appendChild(iconEl);
    nodeRow.appendChild(nameEl);
    el.appendChild(nodeRow);

    nodeRow.addEventListener('click', (e) => {
        e.stopPropagation();
        if (node.type === 'folder') { node.expanded = !node.expanded; renderExplorer(); }
        else openFile(node);
    });

    if (node.type === 'folder' && node.expanded && node.children) {
        const childrenContainer = document.createElement('div');
        node.children.forEach(child => childrenContainer.appendChild(createTreeNode(child, depth + 1)));
        el.appendChild(childrenContainer);
    }
    return el;
}

// --- Editor and Tabs ---
function openFile(node) {
    if (!openTabs.find(t => t.id === node.id)) openTabs.push(node);
    activeTabId = node.id;
    renderTabs();
    renderEditor();
}

function renderTabs() {
    const tabsContainer = document.getElementById('editor-tabs');
    tabsContainer.innerHTML = '';
    openTabs.forEach(tabData => {
        const tabEl = document.createElement('div');
        tabEl.className = 'tab ' + (tabData.id === activeTabId ? 'active' : '');
        let iconClass = 'fa-regular fa-file', iconColor = '#cccccc';
        if (tabData.name.endsWith('.html')) { iconClass = 'fa-brands fa-html5'; iconColor = '#e34c26'; }
        if (tabData.name.endsWith('.css')) { iconClass = 'fa-brands fa-css3-alt'; iconColor = '#264de4'; }
        if (tabData.name.endsWith('.js')) { iconClass = 'fa-brands fa-js'; iconColor = '#f7df1e'; }
        tabEl.innerHTML = `<i class="tab-icon ${iconClass}" style="color:${iconColor}"></i><span>${tabData.name}</span><i class="fa-solid fa-xmark tab-close"></i>`;
        tabEl.addEventListener('click', () => { activeTabId = tabData.id; renderTabs(); renderEditor(); });
        tabEl.querySelector('.tab-close').addEventListener('click', (e) => { e.stopPropagation(); closeTab(tabData.id); });
        tabsContainer.appendChild(tabEl);
    });
}

function closeTab(id) {
    const index = openTabs.findIndex(t => t.id === id);
    if (index !== -1) {
        openTabs.splice(index, 1);
        activeTabId = openTabs.length > 0 ? openTabs[Math.max(0, index - 1)].id : null;
        renderTabs();
        renderEditor();
    }
}

function renderEditor() {
    if (!monacoEditor) return;
    const langStatus = document.getElementById('status-language');
    if (activeTabId) {
        const activeTab = openTabs.find(t => t.id === activeTabId);
        const lang = activeTab.language || 'plaintext';
        const model = monaco.editor.createModel(activeTab.content || '', lang);
        monacoEditor.setModel(model);
        // Save content back on change
        model.onDidChangeContent(() => { activeTab.content = monacoEditor.getValue(); });
        langStatus.textContent = lang.toUpperCase();
        monacoEditor.updateOptions({ readOnly: false });
    } else {
        monacoEditor.setModel(monaco.editor.createModel('', 'plaintext'));
        monacoEditor.updateOptions({ readOnly: true });
        langStatus.textContent = 'Plain Text';
    }
}

// --- Dropdown Menus ---
const menuData = {
    'menu-file': [
        { label: 'New Text File', shortcut: 'Ctrl+N' }, { label: 'New Window', shortcut: 'Ctrl+Shift+N' },
        { type: 'separator' }, { label: 'Open File...', shortcut: 'Ctrl+O' }, { label: 'Open Folder...', shortcut: 'Ctrl+K Ctrl+O' },
        { type: 'separator' }, { label: 'Save', shortcut: 'Ctrl+S' }, { label: 'Save As...', shortcut: 'Ctrl+Shift+S' },
        { type: 'separator' }, { label: 'Exit' }
    ],
    'menu-edit': [
        { label: 'Undo', shortcut: 'Ctrl+Z' }, { label: 'Redo', shortcut: 'Ctrl+Y' },
        { type: 'separator' }, { label: 'Cut', shortcut: 'Ctrl+X' }, { label: 'Copy', shortcut: 'Ctrl+C' }, { label: 'Paste', shortcut: 'Ctrl+V' }
    ],
    'menu-selection': [{ label: 'Select All', shortcut: 'Ctrl+A' }, { label: 'Expand Selection', shortcut: 'Shift+Alt+Right' }],
    'menu-view': [
        { label: 'Explorer', shortcut: 'Ctrl+Shift+E' }, { label: 'Search', shortcut: 'Ctrl+Shift+F' },
        { label: 'Source Control', shortcut: 'Ctrl+Shift+G' }, { type: 'separator' }, { label: 'Terminal', shortcut: 'Ctrl+`' }
    ],
    'menu-go': [{ label: 'Go to File...', shortcut: 'Ctrl+P' }, { label: 'Go to Symbol...', shortcut: 'Ctrl+Shift+O' }],
    'menu-run': [{ label: 'Start Debugging', shortcut: 'F5' }, { label: 'Run Without Debugging', shortcut: 'Ctrl+F5' }],
    'menu-terminal': [{ label: 'New Terminal', shortcut: 'Ctrl+Shift+`' }, { label: 'Split Terminal', shortcut: 'Ctrl+Shift+5' }],
    'menu-help': [{ label: 'Welcome' }, { label: 'Documentation' }, { label: 'Show All Commands', shortcut: 'Ctrl+Shift+P' }]
};

function initDropdowns() {
    const menuItems = document.querySelectorAll('.title-bar-menu .menu-item');
    let activeDropdown = null;

    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.stopPropagation();
            if (activeDropdown && activeDropdown.id === `dropdown-${item.id}`) closeDropdown();
            else showDropdown(item, item.id);
        });
        item.addEventListener('mouseenter', () => { if (activeDropdown) showDropdown(item, item.id); });
    });

    document.addEventListener('click', closeDropdown);

    function showDropdown(anchor, menuId) {
        closeDropdown();
        const data = menuData[menuId];
        if (!data) return;
        anchor.classList.add('active');
        const dropdown = document.createElement('div');
        dropdown.className = 'dropdown-menu active';
        dropdown.id = `dropdown-${menuId}`;
        const rect = anchor.getBoundingClientRect();
        dropdown.style.left = rect.left + 'px';
        data.forEach(entry => {
            if (entry.type === 'separator') {
                const sep = document.createElement('div'); sep.className = 'dropdown-separator'; dropdown.appendChild(sep);
            } else {
                const row = document.createElement('div');
                row.className = 'dropdown-item';
                row.innerHTML = `<span>${entry.label}</span>${entry.shortcut ? `<span class="shortcut">${entry.shortcut}</span>` : ''}`;
                row.addEventListener('click', () => { console.log(`Clicked: ${entry.label}`); closeDropdown(); });
                dropdown.appendChild(row);
            }
        });
        document.body.appendChild(dropdown);
        activeDropdown = dropdown;
    }

    function closeDropdown() {
        if (activeDropdown) { activeDropdown.remove(); activeDropdown = null; }
        document.querySelectorAll('.menu-item').forEach(m => m.classList.remove('active'));
    }
}
